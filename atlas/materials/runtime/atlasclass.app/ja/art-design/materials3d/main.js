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
      case 'four': return "塑造は足す・彫刻は取り除く\n鋳造は置き換える・構成は接合する";
      case 'add': return `塑造: ${M.ADD.n} 個の塊のうち ${M.addCount(M.U(s, 'add'))} 個を押し付けた`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `彫る: ${M.BLOCK_N} 個の立方体のうち ${n} 個を除いた(${M.pc(n / M.BLOCK_N)})
形に残る: ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "接合: ほぞ、ツメ、重ね、ピン、接着、溶接" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `紐 ${M.coilCount(M.U(s, 'coil'))} / ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
作った時 ${M.POT.h} → 焼成後 ${M.POT_FIRED.toFixed(1)}(${M.pc(M.SHRINK)}、一般的な値)`;
      case 'fiber': return `横糸 ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} / ${M.WEAVE.rows} 段 · 縦糸 ${M.WEAVE.warp} 本`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} 個の拾い物を組み立てた` : `${M.FOUND.length} 個の拾い物`;
      case 'print': return `層 ${M.printLayer(M.U(s, 'print'))} / ${M.LAYERS}
層の厚さ ${M.PRINT.layer} mm、高さ ${M.PRINT.h} mm`;
      case 'attr': return `本来の性質: 同じ · 解釈: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "彫刻" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
