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
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "运动报警：服务器机房" : "运动传感器静默"}\n${cams.length ? `被摄像头拍到：${cams.join(', ')}` : "没有摄像头拍到"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `手段 ${p.k + 1} / ${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `阶段 ${p.k + 1} / ${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "门：没有锁" : "门：已上锁"}\n${r.hit ? "资产已被攻陷" : r.open ? "威胁正在途中" : "这里没有入口"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `最大：每年 ${k$(M.RISKS_BY_LOSS[0].loss)}
最小：每年 ${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)}`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `风险 ${r.n}：${M.LIKE[r.l]}，严重程度 ${M.SEV[r.s]}
评级：${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
剩余风险每年 ${k$(Math.round(r.left / 1000) * 1000)}`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
没有它：${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `已通过的层 ${Math.min(r.crossed, M.STOP)} / ${M.LAYERS.length}
${r.halted ? `在${M.LAYERS[M.STOP]}层被拦下` : "向内推进"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `已满足的策略规则：${d.fix.filter(x => x > 0.5).length} / ${M.POLICY.length}`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "两个人在隔离门厅内" : "隔离门厅：一次一人"}
内门 ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `开门次数 ${d.n} / ${M.DOORLOG.length}
在 ${M.OPEN_LIMIT} 秒内：${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
