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
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} jawaban kritis mengikuti kelompok
sendirian, di bawah ${pc(M.ASCH.alone)} salah`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "menjelaskan perilaku orang lain: pribadinya" : "menjelaskan perilaku sendiri: situasinya";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "pesimistis: internal, stabil, global" : "optimistis: eksternal, tidak stabil, spesifik"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `gajimu $${M.COMP.you}k
gaji mereka rata-rata $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "kelompok dalam: beragam\nkelompok luar: dianggap serupa semua";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\nseberapa menyenangkan, −5 sampai +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "rute sentral: argumen ditimbang\nperubahan bertahan lama" : "rute periferal: isyarat\nperubahan memudar";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.milLeft(v)} dari ${M.MIL.n} masih patuh`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\nmenolong sebelum kejang berakhir";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `rata-rata yang setuju: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
rata-rata yang menolak: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `kamu ${a} · dia ${b} tahun
(hasil rekaan)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "kebutuhan belum terpenuhi"; }
      case 'triad': return "pribadi ⇄ perilaku ⇄ lingkungan";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `gairah ${x.toFixed(1)} dari 10
sulit ${pc(M.ydPerf(x, M.YD.hard))} · mudah ${pc(M.ydPerf(x, M.YD.easy))} dari terbaik`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
