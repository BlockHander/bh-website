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
      case 'compose': return M.composeU(M.U(s, 'compose')) > 0.5 ? `${M.COMPOSE.parts}個の立体、配置済み
反復 · バランス · 強調` : `${M.COMPOSE.parts}個の立体、ばらばら
まだ働いている原則はなし`;
      case 'unity': return `${M.UNITY.n} units\n${M.unityStep(M.U(s, 'unity'))}`;
      case 'rhythm': { const R = M.RHYTHMS[M.rhythmAt(s).k]; return `${M.FINS} fins: ${R.name}\n${R.text}`; }
      case 'movement': return `実際：羽根は${M.VANE_T}秒で一回転
暗示：らせんが目を上へ導く`;
      case 'proportion': return `高さ : 幅 = ${f2(M.propAt(s).r)} : 1`;
      case 'scale': { const k = M.scaleK(M.U(s, 'scale')), S = M.scaled(k); return `×${f1(k)}：高さ${f2(S.h)} m · 表面積${f2(S.area)} m²
重さ${n0(S.kg)} kg (×${n0(k ** 3)})`; }
      case 'balance': { const B = M.BAL[M.balAt(s).k]; return `${B.name}\n${B.text}`; }
      case 'mobile': { const d = M.mobD(M.U(s, 'mobile')), l = M.torque(M.MOB.m1, M.MOB.d1), r = M.torque(M.MOB.m2, d); return `左 ${M.MOB.m1} g × ${M.MOB.d1} cm = ${n0(l)} g·cm
右 ${M.MOB.m2} g × ${f1(d)} cm = ${n0(r)} g·cm${Math.abs(r - l) < 5 ? "：水平" : ''}`; }
      case 'tip': { const L = M.armL(M.U(s, 'tip')), x = M.comX(L); return `腕${f1(L)} cm · 重心は${f1(x)} cm先
土台の縁${M.TIP.edge} cm：${x > M.TIP.edge ? 'tips' : 'stands'}`; }
      case 'emphasis': return M.emphStep(M.U(s, 'emphasis'));
      case 'connect': { const J = M.JOINS[M.joinAt(s).k]; return `${J.name}\n${J.text}`; }
      case 'juxta': { const P = M.PAIRS[M.juxAt(s).k]; return `${P.name}\n${P.text}`; }
      case 'hierarchy': return M.hierStep(M.U(s, 'hierarchy'));
      case 'summary': { const p = M.PRINCIPLES[M.sumAt(s).k]; return `${M.PRINCIPLES.length}のうち${M.sumAt(s).k + 1}：${p.name}
${p.gloss}`; }
    }
    return '';
  },
});
