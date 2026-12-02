// Chapter 2: cognition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stores': return `${M.STORE.n} kích thích → ${M.STORE_ATT} được chú ý → ${M.STORE_LTM} được mã hóa
hình minh họa mô hình đa kho`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} đĩa giống hệt nhau`; }
      case 'attend': return `số lần chuyền đếm được: ${M.passCount(M.U(s, 'attend'))}
khoảng một nửa số người nhận ra con khỉ đột`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `khoảng cách ${d.toFixed(1)} đơn vị
độ hội tụ ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name} có phải là chim không?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} lần kiểm tra
trong ${M.SEARCH.n} khả năng`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
lần tung tiếp theo: ${pc(M.P_HEADS)} mặt ngửa`; }
      case 'wm': return `bộ điều hành trung tâm → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} chữ cái
phạm vi ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} khối
phạm vi ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "sau một khoảng trễ: mất hiệu ứng gần nhất\ndữ liệu giả định" : "nhớ lại ngay: hiệu ứng đầu và hiệu ứng gần nhất\ndữ liệu giả định";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `trễ ${t.toFixed(1)} s, bị chặn nhắc lại
nhớ lại ${Math.round(M.recallAt(t))}% (minh họa)`; }
      case 'context': return `cùng nơi: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} từ
khác nơi: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (giả định)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `sau ${M.EBB_T[k - 1]}: tiết kiệm ${M.EBB[k - 1][1]}%
Ebbinghaus, 1885` : "mức tiết kiệm khi học lại\nEbbinghaus, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `thấy kính vỡ (thực ra không có)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "mỗi điểm số = g + s\nhình minh họa";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: ${b.pct}% số điểm
trung bình ${M.IQ.mean}, SD ${M.IQ.sd}`; }
      case 'target': return "gần nhau: đáng tin cậy\ntrúng hồng tâm: có giá trị";
    }
    return '';
  },
});
