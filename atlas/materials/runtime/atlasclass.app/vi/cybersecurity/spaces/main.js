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
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)} giây
${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "báo động chuyển động: phòng máy chủ" : "cảm biến chuyển động yên lặng"}\n${cams.length ? `trên camera: ${cams.join(', ')}` : "không nằm trên camera nào"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `chiến thuật ${p.k + 1} trên ${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `giai đoạn ${p.k + 1} trên ${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "cửa: không có khóa" : "cửa: đã khóa"}\n${r.hit ? "tài sản bị xâm phạm" : r.open ? "mối đe dọa đang tới" : "không có đường vào ở đây"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `lớn nhất: ${k$(M.RISKS_BY_LOSS[0].loss)} mỗi năm
nhỏ nhất: ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)} mỗi năm`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `rủi ro ${r.n}: ${M.LIKE[r.l]}, mức nghiêm trọng ${M.SEV[r.s]}
xếp hạng: ${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
rủi ro còn lại ${k$(Math.round(r.left / 1000) * 1000)} mỗi năm`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
nếu không có nó: ${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `số lớp đã qua ${Math.min(r.crossed, M.STOP)} trên ${M.LAYERS.length}
${r.halted ? `bị chặn ở lớp ${M.LAYERS[M.STOP]}` : "đang tiến vào trong"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `quy tắc chính sách đã đạt: ${d.fix.filter(x => x > 0.5).length} trên ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "hai người bên trong tiền sảnh" : "tiền sảnh: từng người một"}
cửa trong ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `số lần mở ${d.n} trên ${M.DOORLOG.length}
trong ${M.OPEN_LIMIT} giây: ${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
