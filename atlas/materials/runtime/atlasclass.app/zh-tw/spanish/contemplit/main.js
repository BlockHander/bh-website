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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "移工路線\n南德州 → 中西部" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "第二天早上\n回去工作" : p.fear > 0.3 ? "那句咒罵\n而地面撐住了" : p.brother > 0.5 ? "連弟弟也是" : p.fall > 0.5 ? "父親，被太陽擊倒" : "田野，在酷熱中"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "再次回到家\n沒有帶回禮物" : p.stop > 0.5 ? "在門口被擋下" : p.walk > 0.9 ? "資料庫" : "聖誕夜\n瑪麗亞太太進城去"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `上午 ${M.hm(p.min)}
燈號：${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
奇卡諾運動 · Transición`;
      case 'skill': return "第 1 + 2 題：15% · 第 3 + 4 題：35%\n內容 + 語言";
    }
    return '';
  },
});
