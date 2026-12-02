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
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "壓力源出現前"}
抵抗力 ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} 正常`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
生活變動單位（Holmes & Rahe，${M.SRRS_N} 項事件）`;
      case 'coping': { const u = M.U(s, 'coping'); return `痛苦為峰值的 ${Math.round(100 * M.distress(u))}%
${M.copeU(u).act > 0.5 ? "因應正在奏效" : "壓力源出現了"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} 項優勢，共 ${M.N_STRENGTHS} 項
${M.VIRTUES.length} 項美德（VIA，2004）`; }
      case 'bounce': return "不良事件後的功能表現\n復原力 · 復原 · 成長（示意）";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `壓力 ${f1(st)}   門檻 ${M.THRESH}
${M.DIATH.length} 人中有 ${M.crossed(st)} 人超過（假設）`; }
      case 'synapse': return page.look.ssri ? "血清素：再回收被阻斷\n它在突觸中停留更久" : "多巴胺：釋放、結合、被回收\n多巴胺假說";
      case 'mood': return `第 ${Math.floor(M.moodT(M.U(s, 'mood')))} 個月，共 ${M.MOOD.T} 個月
示意病程`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `第 ${Math.floor(t)} 分鐘：逃避 ${Math.round(M.escape(t))}，留下 ${Math.round(M.expose(t))}
假設的評分，0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name}人格障礙症
${M.CLUSTERS[p.c].name}：${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
個人中心治療（Rogers）`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → 非理性 B → C" : "D：駁斥 → 理性 B → 新的 C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `效果量 ${d.toFixed(2)}：優於 ${Math.round(100 * M.cdf(d))}% 的未治療者
Smith & Glass ${M.SG.year}：${M.SG.d}，${M.SG_PCT}%`; }
    }
    return '';
  },
});
