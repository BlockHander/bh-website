// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "压力源出现之前"}
抗压力 ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} 正常`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
生活变化单位（霍姆斯和拉赫，${M.SRRS_N} 项事件）`;
      case 'coping': { const u = M.U(s, 'coping'); return `痛苦为峰值的 ${Math.round(100 * M.distress(u))}%
${M.copeU(u).act > 0.5 ? "应对正在奏效" : "压力源出现了"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} / ${M.N_STRENGTHS} 项优势
${M.VIRTUES.length} 项美德（VIA，2004）`; }
      case 'bounce': return "不良事件之后的功能状态\n心理韧性 · 恢复 · 成长（示意）";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `压力 ${f1(st)}   阈限 ${M.THRESH}
${M.crossed(st)} / ${M.DIATH.length} 越过阈限（假设）`; }
      case 'synapse': return page.look.ssri ? "血清素：再摄取被阻断\n它在突触中停留更久" : "多巴胺：释放、结合、被重新摄取\n多巴胺假说";
      case 'mood': return `第 ${Math.floor(M.moodT(M.U(s, 'mood')))} 个月，共 ${M.MOOD.T} 个月
示意病程`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `第 ${Math.floor(t)} 分钟：逃避 ${Math.round(M.escape(t))}，留下 ${Math.round(M.expose(t))}
假设评分，0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name}型人格障碍
${M.CLUSTERS[p.c].name}：${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
以人为中心疗法（罗杰斯）`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → 不合理的 B → C" : "D：被驳斥 → 合理的 B → 新的 C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `效应量 ${d.toFixed(2)}：优于 ${Math.round(100 * M.cdf(d))}% 的未治疗者
史密斯和格拉斯 ${M.SG.year}：${M.SG.d}，${M.SG_PCT}%`; }
    }
    return '';
  },
});
