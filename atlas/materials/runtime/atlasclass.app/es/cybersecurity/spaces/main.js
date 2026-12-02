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
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "alarma de movimiento: cuarto de servidores" : "sensor de movimiento sin actividad"}\n${cams.length ? `en cámara: ${cams.join(', ')}` : "fuera de cámara"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `táctica ${p.k + 1} de ${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `fase ${p.k + 1} de ${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "puerta: sin cerradura" : "puerta: con cerradura"}\n${r.hit ? "activo comprometido" : r.open ? "amenaza en camino" : "aquí no hay forma de entrar"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `mayor: ${k$(M.RISKS_BY_LOSS[0].loss)} al año
menor: ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)} al año`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `riesgo ${r.n}: ${M.LIKE[r.l]}, gravedad ${M.SEV[r.s]}
clasificación: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
riesgo restante ${k$(Math.round(r.left / 1000) * 1000)} al año`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
sin él: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `capas superadas ${Math.min(r.crossed, M.STOP)} de ${M.LAYERS.length}
${r.halted ? `detenido en la capa: ${M.LAYERS[M.STOP]}` : "avanzando hacia adentro"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `reglas de la política cumplidas: ${d.fix.filter(x => x > 0.5).length} de ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "dos dentro del vestíbulo" : "vestíbulo: de uno en uno"}
puerta interior ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `aperturas ${d.n} de ${M.DOORLOG.length}
en ${M.OPEN_LIMIT} s: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
