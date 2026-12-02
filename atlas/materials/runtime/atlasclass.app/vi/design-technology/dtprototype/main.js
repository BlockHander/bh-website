// Chapter 2 of Design Technology: design process and prototyping, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stand': return `cánh tay ở ${f(M.ARM.angle, 1)}°
diện tích chiếm chỗ ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["phác thảo: vài phút", "mô hình bằng bìa: một giờ", "mô hình bằng xốp: một buổi chiều", "bản in 3D: vài giờ, và một mô hình CAD"][M.cycle(s, 'fidelity', 4).k]}
độ trung thực thấp → cao`;
      case 'looks': return `cánh tay ở ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
người dùng thích 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
σ ở chân ${f(M.FEA.sigma * w, 1)} MPa, đầu mút ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["Khám phá", "Xác định", "Phát triển", "Hoàn thiện"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `điện thoại dày ${f(t, 1)} mm
${t <= M.MAXT ? 'fits' : `không vừa: giới hạn ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
trên ${M.MAXTOTAL}`;
      case 'ortho': return "hình chiếu đứng, hình chiếu bằng, hình chiếu cạnh\nphép chiếu góc phần tư thứ nhất";
      case 'explode': return "2 tấm bên, 3 thanh ngang\n4 chân";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `lớp ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} trên ${M.PRINT.layers}
${f(g * M.PRINT.time / 3600, 1)} trên ${f(M.PRINT.time / 3600, 1)} h`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `đã cắt ${r0(d)} trên ${r0(M.PERIM)} mm
${f(d / M.LASER.speed, 1)} s ở ${M.LASER.speed} mm/s`; }
      case 'testing': return `thành công ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
trung bình ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
