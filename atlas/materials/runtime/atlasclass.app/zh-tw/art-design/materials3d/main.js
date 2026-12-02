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
      case 'four': return "塑造是添加 · 雕刻是去除\n翻模是替換 · 組構是接合";
      case 'add': return `塑造：已壓上 ${M.ADD.n} 塊中的 ${M.addCount(M.U(s, 'add'))} 塊`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `雕刻：已去除 ${M.BLOCK_N} 個方塊中的 ${n} 個（${M.pc(n / M.BLOCK_N)}）
形體保留 ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "已接合：嵌槽、卡榫、搭接、銷接、膠合、焊接" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `第 ${M.coilCount(M.U(s, 'coil'))} 條盤條，共 ${M.COIL.n} 條`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
製作時 ${M.POT.h} → 燒成後 ${M.POT_FIRED.toFixed(1)}（${M.pc(M.SHRINK)}，一般情況）`;
      case 'fiber': return `緯線第 ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} 列，共 ${M.WEAVE.rows} 列 · ${M.WEAVE.warp} 條經線`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} 件現成物，已組合` : `${M.FOUND.length} 件現成物`;
      case 'print': return `第 ${M.printLayer(M.U(s, 'print'))} 層，共 ${M.LAYERS} 層
${M.PRINT.layer} mm 的層，高 ${M.PRINT.h} mm`;
      case 'attr': return `本質：相同 · 詮釋：${M.attrW(M.U(s, 'attr')) > 0.5 ? "一件雕塑" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
