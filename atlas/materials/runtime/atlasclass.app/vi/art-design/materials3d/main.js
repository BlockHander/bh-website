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
      case 'four': return "nặn thì thêm vào · đẽo gọt thì lấy bớt đi\nđúc thì thay thế · lắp ghép thì nối lại";
      case 'add': return `nặn: đã ấn ${M.addCount(M.U(s, 'add'))} trên ${M.ADD.n} cục`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `đẽo gọt: đã bỏ ${n} trên ${M.BLOCK_N} khối lập phương (${M.pc(n / M.BLOCK_N)})
hình khối giữ lại ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "đã ghép: rãnh, chốt lưỡi, chồng mép, đinh ghim, keo, hàn" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `cuộn ${M.coilCount(M.U(s, 'coil'))} trên ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
${M.POT.h} in lúc làm → ${M.POT_FIRED.toFixed(1)} in sau khi nung (${M.pc(M.SHRINK)}, thông thường)`;
      case 'fiber': return `hàng sợi ngang ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} trên ${M.WEAVE.rows} · ${M.WEAVE.warp} sợi dọc`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} vật tìm được, đã lắp ghép` : `${M.FOUND.length} vật tìm được`;
      case 'print': return `lớp ${M.printLayer(M.U(s, 'print'))} trên ${M.LAYERS}
lớp ${M.PRINT.layer} mm, cao ${M.PRINT.h} mm`;
      case 'attr': return `vốn có: như nhau · được diễn giải: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "một tác phẩm điêu khắc" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
