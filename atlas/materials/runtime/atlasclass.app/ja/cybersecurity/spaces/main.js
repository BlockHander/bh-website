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
      case 'plan': { const c = t(s, 'plan'); return `t ${c.toFixed(1)} 秒
${M.planPhase(c)}`; }
      case 'planrisk': return M.PRISK.map(([lvl, room]) => `${room}: ${lvl}`).join('\n');
      case 'plandetect': { const c = t(s, 'plandetect'), p = M.kf(M.ADV, c), cams = M.CAMS.filter(k => M.inCam(k, p)).map(k => k[0]); return `${c >= M.T_MOTION && c < M.PLAN_FADE[1] ? "人感アラーム:サーバー室" : "人感センサーは静か"}\n${cams.length ? `カメラに映っている:${cams.join(', ')}` : "どのカメラにも映っていない"}`; }
      case 'pressure': { const p = M.pressureAt(t(s, 'pressure')); return `手口${p.k + 1}/${M.CUES.length}
${M.PRESSURE[p.line][0]}`; }
      case 'foes': { const f = M.FOES[M.foesAt(t(s, 'foes')).k]; return `${f[0]}\nmotive: ${f[1]}`; }
      case 'phases': { const p = M.phasesAt(t(s, 'phases')); return `段階${p.k + 1}/${M.PHASES.length}
${M.PHASES[p.k][0]}`; }
      case 'triple': { const r = M.tripleAt(t(s, 'triple')); return `${r.open ? "ドア:鍵なし" : "ドア:施錠"}\n${r.hit ? "資産が侵害された" : r.open ? "脅威が向かっている" : "ここからは入れない"}`; }
      case 'matrix': { if ((page.look.quant || 0) > 0.5) return `最大:年間${k$(M.RISKS_BY_LOSS[0].loss)}
最小:年間${k$(M.RISKS_BY_LOSS[M.RISKS.length - 1].loss)}`; const r = M.RISKS[M.matrixAt(t(s, 'matrix')).lit]; return `リスク${r.n}:${M.LIKE[r.l]}、深刻度${M.SEV[r.s]}
評価:${r.rate}`; }
      case 'respond': { const r = M.respondAt(t(s, 'respond')); return `${M.RESPONSES[r.station]}
残るリスク 年間${k$(Math.round(r.left / 1000) * 1000)}`; }
      case 'cia': { const c = M.CIA[M.ciaAt(t(s, 'cia')).k]; return `${c[0]}
対策なしの場合:${c[2]}`; }
      case 'grid': { const c = M.CONTROLS[M.gridAt(t(s, 'grid')).k]; return `${c[2]}\n${M.TYPES[c[0]]}, ${M.FUNCS[c[1]]}`; }
      case 'rings': { const r = M.ringsAt(t(s, 'rings')); return `通過した層 ${M.LAYERS.length}層中${Math.min(r.crossed, M.STOP)}層
${r.halted ? `${M.LAYERS[M.STOP]}の層で止められた` : "内側へ進行中"}`; }
      case 'door': { const d = M.doorAt(t(s, 'door')); return `${d.piggy ? 'piggybacking' : 'tailgating'}\ndoor ${d.door > 0.05 ? 'open' : 'shut'}`; }
      case 'snoop': return M.SNOOP[M.snoopAt(t(s, 'snoop')).k][0];
      case 'ports': return `threat: ${M.PORTS[M.portsAt(t(s, 'ports')).k][0]}`;
      case 'desk': { const d = M.deskAt(t(s, 'desk')); return `満たしたポリシールール:${M.POLICY.length}件中${d.fix.filter(x => x > 0.5).length}件`; }
      case 'site': { const v = M.vestAt(t(s, 'site')); return `${v.two ? "前室の中に2人" : "前室:一度に1人"}
内側のドア ${v.inn > 0.05 ? 'open' : 'locked'}`; }
      case 'doorlog': { const d = M.doorlogAt(t(s, 'doorlog')); return `開放 ${M.DOORLOG.length}回中${d.n}回
${M.OPEN_LIMIT}秒間で:${M.FLAGGED.filter(i => i < d.n).length}`; }
    }
    return '';
  },
});
