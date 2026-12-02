// Chapter 1: the elements of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}
điểm → nét → hình → độ đậm nhạt`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
${M.ELEMENTS.length} yếu tố · ${M.PRINCIPLES.length} nguyên lý`; }
      case 'point': { const u = M.U(s, 'point'); return `hàng: ${M.rowShown(u)} trên ${M.ROW_N} điểm · chấm li ti: ${M.stipShown(u)} trên ${M.STIP.n} chấm
nhiều chấm hơn trong một vùng: mảng sắc tối hơn`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `lực ấn ${pc(M.pressure(x))}: nửa bề rộng ${M.weightAt(x).toFixed(2)}
nét ở ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `${pc(m)} quãng đường từ hình học đến hữu cơ
chỉ có đường viền thay đổi`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "hình dương được nhấc ra\ncòn lại hình âm: cũng là một hình" : "hình dương và hình âm\ndùng chung mọi đường biên";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} mặt phẳng, kéo rời ra
mặt trước che mặt giữa che mặt sau` : `${M.LAYERS.length} mặt phẳng, ép phẳng lại
một mặt phẳng tranh`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `ánh sáng từ ${t > 95 ? "phía trên bên trái" : t < 85 ? "phía trên bên phải" : 'above'}
độ đậm nhạt: bậc ${M.SPHERE.highlight} đến ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `hình ở bậc ${M.CONTRAST.fig} · nền ở bậc ${g}
chênh lệch: ${c} bậc trên thang`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
bậc ${a}–${b} trên ${M.STEPS}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "sờ được: bề mặt thật sự nhô lên" : "thấy được, không sờ được: bề mặt phẳng"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `không gian sâu
dấu hiệu: ${M.CUES.join(', ')}` : "không gian nông\nkhông có dấu hiệu chiều sâu: các hình nằm trên bề mặt";
      case 'trans': return `mặt phẳng trước ${pc(M.opAt(M.U(s, 'trans')))} đục
phim: 1 tấm ${pc(M.cover(1))}, 2 tấm ${pc(M.cover(2))}, 3 tấm ${pc(M.cover(3))}`;
      case 'time': return `khung hình ${M.cycle(s, 'time', M.FRAMES).k + 1} trên ${M.FRAMES}
chuyển động ngụ ý: ${M.GHOSTS} bản lặp mờ dần`;
    }
    return '';
  },
});
