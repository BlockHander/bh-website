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
      case 'components': { const c = M.COMPONENTS[M.cycle(s, 'components', M.COMPONENTS.length).k]; return `${c.name} (terkait ${c.kind})
uji: ${c.test}`; }
      case 'overload': { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return `hari ke-${f(t, 1)}: performa ${f(M.perfAt(t), 2)} × awal
${t < M.STOP ? "latihan tiap 2 hari, beban naik" : "latihan berhenti"} (ilustrasi)`; }
      case 'fitt': { const m = M.smooth(0.42, 0.56, M.U(s, 'fitt')) * (1 - M.smooth(0.9, 0.99, M.U(s, 'fitt'))), p = m < 0.5 ? M.PLAN_A : M.PLAN_B; return `${p.name}: ${M.sessions(p)} × ${p.min} menit = ${M.weekMin(p)} menit seminggu
pada ${p.hr[0]}–${p.hr[1]}% HRmaks`; }
      case 'zones': { const t = M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones')); return `${f(t, 1)} menit: ${Math.round(M.hrAt(t))} dpm
target ${Math.round(M.karvonen(M.TARGET[0]))}–${Math.round(M.karvonen(M.TARGET[1]))} dpm (Karvonen)`; }
      case 'methods': { const m = M.METHODS[M.cycle(s, 'methods', 3).k]; return `${m.name}\n${m.is}`; }
      case 'circuit': { const k = M.cycle(s, 'circuit', M.STATIONS.length).k; return `pos ${k + 1} dari ${M.STATIONS.length}: ${M.STATIONS[k].toLowerCase()}
${M.WORK_S} s bekerja, ${M.REST_S} s berpindah · ${M.CIRCUIT_MIN} menit seluruhnya`; }
      case 'period': { const w = M.WEEKS * 0.999 * M.U(s, 'period'); return `minggu ke-${Math.floor(w) + 1}: ${M.phaseAt(w).name.toLowerCase()}
volume ${f(M.volAt(w), 2)} · intensitas ${f(M.intAt(w), 2)} (ilustrasi)`; }
      case 'warm': { const t = 60 * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'warm')), p = M.SESSION.find(x => t >= x.from && t < x.to) ?? M.SESSION[2]; return `${f(t, 0)} menit: ${p.name.toLowerCase()}
${Math.round(M.sessHr(t))} dpm (ilustrasi)`; }
      case 'benefits': { const d = 7 * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'benefits')); return `${Math.round(M.cumAt(d))} menit aktivitas sedang sejauh ini
WHO: ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} menit seminggu`; }
      case 'heart': return M.HEARTS.map(h => `${h.name.toLowerCase()}: ${h.hr} × ${h.sv} mL = ${f(M.Q(h), 2)} L/menit`).join('\n');
      case 'groups': { const g = M.GROUPS[M.cycle(s, 'groups', 3).k]; return g.name; }
    }
    return '';
  },
});
