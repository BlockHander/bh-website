// Chapter 4 of AP Human Geography: political patterns and processes (Unit 4), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21.5 : clock }),   // every run is 30 s; at 21.5 the years are late and each turn mid-way
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const e = M.coverNow(c); return `${e.name}: ${e.what}
${M.UN.members} negara anggota PBB`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}
Kurdi: kira-kira ${M.KURDS.lo}–${M.KURDS.hi} juta di ${M.KURDS.states.length} negara`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   merdeka: ${M.afFree(y)} daripada ${M.AF_STATES.length} negara Afrika
belum merdeka: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `kapal ${Math.round(d)} bt (${Math.round(d * M.NMI)} km) ke luar: ${M.zoneAt(d)}
sempadan ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: merah ${r.red} kerusi, biru ${r.blue}
undi: merah ${M.VOTES.red}, biru ${M.VOTES.blue}`; }
      case 'govern': return `persekutuan pada peta: ${M.FEDERAL.length}
negara kesatuan yang mendevolusikan kuasa: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   anggota EU: ${M.euCount(y)}
negara yang lahir daripada perpecahan: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `emparan ${s.out.toFixed(1)} · memusat ${s.inn.toFixed(1)}
${s.net >= 0 ? "negara bertahan" : "negara berpecah"}`; }
      default: return '';
    }
  },
});
