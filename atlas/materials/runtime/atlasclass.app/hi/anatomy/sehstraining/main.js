// Chapter 6: training, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name} (${c.kind}-संबंधित)
परीक्षण: ${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `दिन ${f(t, 1)}: प्रदर्शन ${f(M.perfAt(t), 2)} × आरंभ
${t < M.STOP ? "हर 2 दिन पर प्रशिक्षण, भार बढ़ता हुआ" : "प्रशिक्षण बंद"} (उदाहरण)`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}: ${M.sessions(p)} × ${p.min} min = प्रति सप्ताह ${M.weekMin(p)} min
${p.hr[0]}–${p.hr[1]}% HRmax पर`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)} min: ${Math.round(M.hrAt(t))} bpm
लक्ष्य ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} bpm (कार्वोनेन)`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `${M.STATIONS.length} में से स्टेशन ${k + 1}: ${M.STATIONS[k].toLowerCase()}
${M.WORK_S} s कार्य, ${M.REST_S} s जाने के · कुल ${M.CIRCUIT_MIN} min`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `सप्ताह ${Math.floor(w) + 1}: ${M.phaseAt(w).name.toLowerCase()}
आयतन ${f(M.volAt(w), 2)} · तीव्रता ${f(M.intAt(w), 2)} (उदाहरण)`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)} min: ${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} bpm (उदाहरण)`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `अब तक ${Math.round(M.cumAt(d))} min मध्यम गतिविधि
WHO: प्रति सप्ताह ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} min`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}: ${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/min`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
