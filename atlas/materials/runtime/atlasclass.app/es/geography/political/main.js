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
${M.UN.members} Estados miembros de la ONU`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}
Kurdos: unos ${M.KURDS.lo}–${M.KURDS.hi} millones en ${M.KURDS.states.length} Estados`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   independientes: ${M.afFree(y)} de ${M.AF_STATES.length} Estados africanos
aún no independientes: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `barco a ${Math.round(d)} mn (${Math.round(d * M.NMI)} km): ${M.zoneAt(d)}
frontera ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: rojo ${r.red} escaños, azul ${r.blue}
votos: rojo ${M.VOTES.red}, azul ${M.VOTES.blue}`; }
      case 'govern': return `federaciones en el mapa: ${M.FEDERAL.length}
Estados unitarios que descentralizaron el poder: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   miembros de la UE: ${M.euCount(y)}
Estados nacidos de rupturas: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `centrífugas ${s.out.toFixed(1)} · centrípetas ${s.inn.toFixed(1)}
${s.net >= 0 ? "el Estado se mantiene" : "el Estado se quiebra"}`; }
      default: return '';
    }
  },
});
