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
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "動作警報：伺服器機房" : "動作感測器安靜"}\n${cams.length ? `被攝影機拍到：${cams.join(', ')}` : "沒被任何攝影機拍到"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `手法 ${p.k + 1} / ${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `階段 ${p.k + 1} / ${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "門：沒有鎖" : "門：已上鎖"}\n${r.hit ? "資產已被入侵" : r.open ? "威脅正在路上" : "這裡沒有入口"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `最大：每年 ${k$(M.RISKS_BY_LOSS[0].loss)}
最小：每年 ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)}`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `風險 ${r.n}：${M.LIKE[r.l]}，嚴重度 ${M.SEV[r.s]}
評級：${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
剩餘風險 每年 ${k$(Math.round(r.left / 1000) * 1000)}`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
沒有它：${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `已通過 ${Math.min(r.crossed, M.STOP)} / ${M.LAYERS.length} 層
${r.halted ? `在${M.LAYERS[M.STOP]}層被擋下` : "由外向內推進"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `已符合的政策規則：${d.fix.filter(x => x > 0.5).length} / ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "兩人在隔間內" : "隔間：一次一個人"}
內門 ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `開啟 ${d.n} / ${M.DOORLOG.length} 次
在 ${M.OPEN_LIMIT} 秒內：${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
