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
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)} s
${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "penggera gerakan: bilik pelayan" : "penderia gerakan senyap"}\n${cams.length ? `dirakam kamera: ${cams.join(', ')}` : "tiada kamera"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `taktik ${p.k + 1} daripada ${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `fasa ${p.k + 1} daripada ${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "pintu: tiada kunci" : "pintu: berkunci"}\n${r.hit ? "aset terjejas" : r.open ? "ancaman dalam perjalanan" : "tiada jalan masuk di sini"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `terbesar: ${k$(M.RISKS_BY_LOSS[0].loss)} setahun
terkecil: ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)} setahun`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `risiko ${r.n}: ${M.LIKE[r.l]}, keterukan ${M.SEV[r.s]}
kadar: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
risiko tinggal ${k$(Math.round(r.left / 1000) * 1000)} setahun`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
tanpanya: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `lapisan dilepasi ${Math.min(r.crossed, M.STOP)} daripada ${M.LAYERS.length}
${r.halted ? `dihentikan pada lapisan ${M.LAYERS[M.STOP]}` : "bergerak ke dalam"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `peraturan dasar dipenuhi: ${d.fix.filter(x => x > 0.5).length} daripada ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "dua orang di dalam vestibul" : "vestibul: seorang pada satu masa"}
pintu dalam ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `bukaan ${d.n} daripada ${M.DOORLOG.length}
sepanjang ${M.OPEN_LIMIT} s: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
