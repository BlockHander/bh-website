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
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "trước khi có tác nhân gây căng thẳng"}
sức đề kháng ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} bình thường`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
đơn vị thay đổi cuộc sống (Holmes & Rahe, ${M.SRRS_N} sự kiện)`;
      case 'coping': { const u = M.U(s, 'coping'); return `khổ tâm ${Math.round(100 * M.distress(u))}% mức đỉnh
${M.copeU(u).act > 0.5 ? "cách đối phó đang có hiệu quả" : "tác nhân gây căng thẳng xuất hiện"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} trên ${M.N_STRENGTHS} điểm mạnh
${M.VIRTUES.length} đức tính (VIA, 2004)`; }
      case 'bounce': return "hoạt động chức năng sau biến cố bất lợi\nkhả năng phục hồi tâm lý · hồi phục · phát triển (minh họa)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `căng thẳng ${f1(st)}   ngưỡng ${M.THRESH}
${M.crossed(st)} trên ${M.DIATH.length} người vượt ngưỡng (giả định)`; }
      case 'synapse': return page.look.ssri ? "serotonin: tái hấp thu bị chặn\nnó ở lại synapse lâu hơn" : "dopamine: được giải phóng, gắn vào thụ thể, rồi được tái hấp thu\ngiả thuyết dopamine";
      case 'mood': return `tháng ${Math.floor(M.moodT(M.U(s, 'mood')))} trên ${M.MOOD.T}
diễn tiến minh họa`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `phút ${Math.floor(t)}: trốn tránh ${Math.round(M.escape(t))}, ở lại ${Math.round(M.expose(t))}
mức đánh giá giả định, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `Rối loạn nhân cách ${p.name}
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
liệu pháp lấy thân chủ làm trung tâm (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → B phi lý → C" : "D: được tranh luận lại → B hợp lý → C mới"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `độ lớn hiệu ứng ${d.toFixed(2)}: tốt hơn ${Math.round(100 * M.cdf(d))}% số người không được điều trị
Smith & Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
