// Chapter 2: securing spaces, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const k$ = v => `$${(v / 1000).toFixed(0)}k`;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7.0,
  lookKeys: ['risk', 'detect', 'quant'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)} s\n${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? 'motion alarm: server room' : 'motion sensor quiet'}\n${cams.length ? `on camera: ${cams.join(', ')}` : 'on no camera'}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `tactic ${p.k + 1} of ${M.CUES.length}\n${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `phase ${p.k + 1} of ${M.PHASES.length}\n${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? 'door: no lock' : 'door: locked'}\n${r.hit ? 'asset compromised' : r.open ? 'threat on its way' : 'no way in here'}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `largest: ${k$(M.RISKS_BY_LOSS[0].loss)} a year\nsmallest: ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)} a year`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `risk ${r.n}: ${M.LIKE[r.l]}, ${M.SEV[r.s]} severity\nrating: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}\nrisk left ${k$(Math.round(r.left / 1000) * 1000)} a year`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}\nwithout it: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `layers passed ${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}\n${r.halted ? `stopped at the ${M.LAYERS[M.STOP]} layer` : 'working inward'}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `policy rules met: ${d.fix.filter(x => x > 0.5).length} of ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? 'two inside the vestibule' : 'vestibule: one at a time'}\ninner door ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `openings ${d.n} of ${M.DOORLOG.length}\nover ${M.OPEN_LIMIT} s: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
