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
      case 'cover': { const e = M.coverNow(c); return `${e.name}: ${e.what}\n${M.UN.members} UN member states`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}\nKurds: about ${M.KURDS.lo}–${M.KURDS.hi} million in ${M.KURDS.states.length} states`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   independent: ${M.afFree(y)} of ${M.AF_STATES.length} African states\nnot yet independent: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `ship ${Math.round(d)} nmi (${Math.round(d * M.NMI)} km) out: ${M.zoneAt(d)}\nboundary ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: red ${r.red} seats, blue ${r.blue}\nvotes: red ${M.VOTES.red}, blue ${M.VOTES.blue}`; }
      case 'govern': return `federations on the map: ${M.FEDERAL.length}\nunitary states that devolved power: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   EU members: ${M.euCount(y)}\nstates born of breakups: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `centrifugal ${s.out.toFixed(1)} · centripetal ${s.inn.toFixed(1)}\n${s.net >= 0 ? 'the state holds' : 'the state cracks'}`; }
      default: return '';
    }
  },
});
