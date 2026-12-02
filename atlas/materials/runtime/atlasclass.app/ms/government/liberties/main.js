// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `Pindaan ${a[0]}: ${a[1].toLowerCase()}
diratifikasi ${M.RATIFIED}`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines, ${M.TINKER.year}, ${M.TINKER.vote}
lilitan lengan ${M.TINKER.bands.length} daripada ${M.TINKER.n}: tiada gangguan yang ketara`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}: ${M.testName(v)}
boleh dihukum: ${M.PEGS.filter(p => p.r < r).length} daripada ${M.PEGS.length} jenis ucapan`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["the Times menerbitkan", "mahkamah memerintahkan agar ia dihentikan", `Mahkamah Agung, ${M.PRESS.vote}: penerbitan disambung semula`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "sebelum Heller: tiada keputusan Mahkamah Agung tentang hak individu"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}, ${k.year}
${k.t}: ${k.w} diutamakan`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   diperbadankan ${M.incCount(v)} daripada ${M.INC.length} ditunjukkan
${l ? `terkini: ${l.right}, ${l.kase} (${l.year})` : "Bill of Rights hanya mengikat kerajaan nasional"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}: Pindaan ${st.am}
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "sebelum Griswold: tiada hak privasi yang diiktiraf"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson, ${M.BROWN.plessy}: “berasingan tetapi sama rata”
sekolah berasingan dibenarkan` : `Brown v. Board of Education, ${M.BROWN.year}, ${M.BROWN.vote}
sekolah berasingan pada dasarnya tidak sama rata`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `terkini: ${e.t}, ${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "daerah padat" : "daerah yang dilukis mengikut kaum"}: ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)} biru
seluruh negeri: ${pc(M.SH_ALL)} biru (andaian)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
