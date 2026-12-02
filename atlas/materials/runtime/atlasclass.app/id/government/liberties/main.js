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
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `Amandemen ${a[0]}: ${a[1].toLowerCase()}
diratifikasi ${M.RATIFIED}`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines, ${M.TINKER.year}, ${M.TINKER.vote}
ban lengan ${M.TINKER.bands.length} dari ${M.TINKER.n}: tidak ada gangguan yang berarti`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}: ${M.testName(v)}
dapat dihukum: ${M.PEGS.filter(p => p.r < r).length} dari ${M.PEGS.length} jenis ucapan`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["the Times menerbitkan", "pengadilan memerintahkan untuk berhenti", `Mahkamah Agung, ${M.PRESS.vote}: penerbitan dilanjutkan`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "sebelum Heller: belum ada putusan Mahkamah Agung tentang hak individu"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}, ${k.year}
${k.t}: ${k.w} menang`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   diinkorporasi ${M.incCount(v)} dari ${M.INC.length} yang ditampilkan
${l ? `terbaru: ${l.right}, ${l.kase} (${l.year})` : "Bill of Rights hanya mengikat pemerintah nasional"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}: Amandemen ${st.am}
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "sebelum Griswold: belum ada hak privasi yang diakui"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson, ${M.BROWN.plessy}: “terpisah tetapi setara”
sekolah yang tersegregasi diperbolehkan` : `Brown v. Board of Education, ${M.BROWN.year}, ${M.BROWN.vote}
sekolah terpisah pada dasarnya tidak setara`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `terbaru: ${e.t}, ${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "distrik yang kompak" : "distrik yang digambar berdasarkan ras"}: ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)} biru
seluruh negara bagian: ${pc(M.SH_ALL)} biru (hipotetis)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
