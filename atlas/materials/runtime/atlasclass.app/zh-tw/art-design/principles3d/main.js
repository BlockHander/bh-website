// Chapter 2: the principles of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), n0 = n => Math.round(n).toLocaleString('en-US');

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'compose': return M.composeU(M.U(s, 'compose')) > 0.5 ? `${M.COMPOSE.parts} 個形體，已安排
重複 · 平衡 · 強調` : `${M.COMPOSE.parts} 個形體，散落著
還沒有任何原則在起作用`;
      case 'unity': return `${M.UNITY.n} units\n${M.unityStep(M.U(s, 'unity'))}`;
      case 'rhythm': { const R = M.RHYTHMS[M.rhythmAt(s).k]; return `${M.FINS} fins: ${R.name}\n${R.text}`; }
      case 'movement': return `實際：風葉每 ${M.VANE_T} s 轉一圈
隱含：螺旋引導眼睛向上`;
      case 'proportion': return `高 : 寬 = ${f2(M.propAt(s).r)} : 1`;
      case 'scale': { const k = M.scaleK(M.U(s, 'scale')), S = M.scaled(k); return `×${f1(k)}：高 ${f2(S.h)} m · 表面積 ${f2(S.area)} m²
重量 ${n0(S.kg)} kg（×${n0(k ** 3)}）`; }
      case 'balance': { const B = M.BAL[M.balAt(s).k]; return `${B.name}\n${B.text}`; }
      case 'mobile': { const d = M.mobD(M.U(s, 'mobile')), l = M.torque(M.MOB.m1, M.MOB.d1), r = M.torque(M.MOB.m2, d); return `左 ${M.MOB.m1} g × ${M.MOB.d1} cm = ${n0(l)} g·cm
右 ${M.MOB.m2} g × ${f1(d)} cm = ${n0(r)} g·cm${Math.abs(r - l) < 5 ? "：水平" : ''}`; }
      case 'tip': { const L = M.armL(M.U(s, 'tip')), x = M.comX(L); return `臂長 ${f1(L)} cm · 重心在 ${f1(x)} cm 處
底座邊緣 ${M.TIP.edge} cm：${x > M.TIP.edge ? 'tips' : 'stands'}`; }
      case 'emphasis': return M.emphStep(M.U(s, 'emphasis'));
      case 'connect': { const J = M.JOINS[M.joinAt(s).k]; return `${J.name}\n${J.text}`; }
      case 'juxta': { const P = M.PAIRS[M.juxAt(s).k]; return `${P.name}\n${P.text}`; }
      case 'hierarchy': return M.hierStep(M.U(s, 'hierarchy'));
      case 'summary': { const p = M.PRINCIPLES[M.sumAt(s).k]; return `${M.PRINCIPLES.length}中的${M.sumAt(s).k + 1}:${p.name}
${p.gloss}`; }
    }
    return '';
  },
});
