// Chapter 8: Escritores contemporáneos de Estados Unidos y España, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "迁徙之流\n南得克萨斯 → 中西部" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "第二天早晨\n回去干活" : p.fear > 0.3 ? "诅咒\n大地没有裂开" : p.brother > 0.5 ? "弟弟也倒下了" : p.fall > 0.5 ? "被太阳晒倒的父亲" : "酷热中的田地"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "又回到家\n没有带回礼物" : p.stop > 0.5 ? "在门口被拦下" : p.walk > 0.9 ? "数据库" : "平安夜\ndoña María 去市中心"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `上午 ${M.hm(p.min)}
信号灯：${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
奇卡诺运动 · Transición`;
      case 'skill': return "第 1 题 + 第 2 题：15% · 第 3 题 + 第 4 题：35%\n内容 + 语言";
    }
    return '';
  },
});
