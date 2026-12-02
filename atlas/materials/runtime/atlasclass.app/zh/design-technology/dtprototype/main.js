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
      case 'stand': return `支臂 ${f(M.ARM.angle, 1)}°
占地 ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["草图：几分钟", "纸板样模：一小时", "泡沫模型：一个下午", "3D 打印：几小时，还需要 CAD 模型"][M.cycle(s, 'fidelity', 4).k]}
低保真 → 高保真`;
      case 'looks': return `支臂 ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
用户偏好 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
根部 σ ${f(M.FEA.sigma * w, 1)} MPa,末端 ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["发现", "定义", "开发", "交付"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `手机厚 ${f(t, 1)} mm
${t <= M.MAXT ? 'fits' : `放不进去：上限 ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
共 ${M.MAXTOTAL} 分`;
      case 'ortho': return "正视图、俯视图、侧视图\n第一角投影";
      case 'explode': return "2 块侧板,3 根横梁\n4 只脚垫";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `第 ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} 层，共 ${M.PRINT.layers} 层
${f(g * M.PRINT.time / 3600, 1)} / ${f(M.PRINT.time / 3600, 1)} h`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `已切 ${r0(d)} / ${r0(M.PERIM)} mm
${f(d / M.LASER.speed, 1)} s,速度 ${M.LASER.speed} mm/s`; }
      case 'testing': return `成功 ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
平均 ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
