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
      case 'stand': return `腕 ${f(M.ARM.angle, 1)}°
設置面積 ${M.SIDE[1][0]} × ${M.WIDTH} mm`;
      case 'fidelity': return `${["スケッチ：数分", "厚紙のモックアップ：1時間", "発泡材のモデル：午後いっぱい", "3Dプリント：数時間、そしてCADモデル"][M.cycle(s, 'fidelity', 4).k]}
低忠実度 → 高忠実度`;
      case 'looks': return `腕 ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°
利用者の好みは 60–70°`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
根元の σ ${f(M.FEA.sigma * w, 1)} MPa、先端 ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["発見する", "定義する", "展開する", "提供する"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `スマートフォンの厚さ ${f(t, 1)} mm
${t <= M.MAXT ? 'fits' : `入らない：限界 ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
${M.MAXTOTAL} 点中`;
      case 'ortho': return "正面図、平面図、側面図\n第一角法";
      case 'explode': return "側板 2枚、横木 3本\n脚 4つ";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `${M.PRINT.layers} 層中 ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)} 層目
${f(M.PRINT.time / 3600, 1)} 時間中 ${f(g * M.PRINT.time / 3600, 1)} 時間`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(M.PERIM)} mm のうち ${r0(d)} mm を切断
${f(d / M.LASER.speed, 1)} 秒、${M.LASER.speed} mm/s`; }
      case 'testing': return `成功 ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
平均 ${f(M.MEANT, 1)} 秒`;
    }
    return '';
  },
});
