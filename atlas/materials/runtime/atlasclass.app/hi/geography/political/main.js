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
संयुक्त राष्ट्र के ${M.UN.members} सदस्य राज्य`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}
कुर्द: ${M.KURDS.states.length} राज्यों में लगभग ${M.KURDS.lo}–${M.KURDS.hi} मिलियन`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   स्वतंत्र: ${M.AF_STATES.length} अफ़्रीकी राज्यों में से ${M.afFree(y)}
अभी स्वतंत्र नहीं: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `जहाज़ तट से ${Math.round(d)} nmi (${Math.round(d * M.NMI)} km) बाहर: ${M.zoneAt(d)}
सीमा ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: लाल ${r.red} सीटें, नीला ${r.blue}
मत: लाल ${M.VOTES.red}, नीला ${M.VOTES.blue}`; }
      case 'govern': return `मानचित्र पर संघ: ${M.FEDERAL.length}
एकात्मक राज्य जिन्होंने शक्ति सौंपी: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   EU सदस्य: ${M.euCount(y)}
विघटनों से जन्मे राज्य: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `अपकेंद्री ${s.out.toFixed(1)} · अभिकेंद्री ${s.inn.toFixed(1)}
${s.net >= 0 ? "राज्य टिका रहता है" : "राज्य टूट जाता है"}`; }
      default: return '';
    }
  },
});
