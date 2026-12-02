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
      case 'four': return "소조는 더한다 · 조각은 덜어 낸다\n주조는 옮겨 담는다 · 구성은 잇는다";
      case 'add': return `소조: 흙덩이 ${M.ADD.n}개 중 ${M.addCount(M.U(s, 'add'))}개를 눌러 붙임`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `조각: 정육면체 ${M.BLOCK_N}개 중 ${n}개를 덜어 냄(${M.pc(n / M.BLOCK_N)})
형태에 남은 양 ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "이음: 홈, 장부, 겹침, 핀, 접착, 용접" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `코일 ${M.COIL.n}개 중 ${M.coilCount(M.U(s, 'coil'))}번째`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
만든 상태 ${M.POT.h} → 구운 뒤 ${M.POT_FIRED.toFixed(1)}(${M.pc(M.SHRINK)}, 일반적인 값)`;
      case 'fiber': return `씨실 ${M.WEAVE.rows}줄 중 ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)}번째 · 날실 ${M.WEAVE.warp}가닥`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `발견된 물건 ${M.FOUND.length}개를 조립함` : `발견된 물건 ${M.FOUND.length}개`;
      case 'print': return `${M.LAYERS}층 중 ${M.printLayer(M.U(s, 'print'))}층
층 두께 ${M.PRINT.layer} mm, 높이 ${M.PRINT.h} mm`;
      case 'attr': return `본래의 속성: 같음 · 해석된 속성: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "조각 작품" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
