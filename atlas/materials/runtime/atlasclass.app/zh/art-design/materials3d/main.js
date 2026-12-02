// Chapter 3: materials and processes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': return "塑造是加法 · 雕刻是减法\n翻模是替换 · 构造是接合";
      case 'add': return `塑造：已按上${M.addCount(M.U(s, 'add'))} / ${M.ADD.n}块泥`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `雕刻：已去掉${n} / ${M.BLOCK_N}个立方体（${M.pc(n / M.BLOCK_N)}）
形体保留${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "接合：插槽、榫舌、搭接、销接、粘接、焊接" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `第${M.coilCount(M.U(s, 'coil'))}圈泥条，共${M.COIL.n}圈`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
成型时${M.POT.h} → 烧成后${M.POT_FIRED.toFixed(1)}（${M.pc(M.SHRINK)}，典型值）`;
      case 'fiber': return `第${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)}行纬线，共${M.WEAVE.rows}行 · ${M.WEAVE.warp}根经线`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length}件现成物，已组合` : `${M.FOUND.length}件现成物`;
      case 'print': return `第${M.printLayer(M.U(s, 'print'))}层，共${M.LAYERS}层
层厚${M.PRINT.layer} mm，高${M.PRINT.h} mm`;
      case 'attr': return `固有：相同 · 解读：${M.attrW(M.U(s, 'attr')) > 0.5 ? "一件雕塑" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
