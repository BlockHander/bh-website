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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "移動労働者の流れ\nサウステキサス → 中西部" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "翌朝\n仕事に戻る" : p.fear > 0.3 ? "呪い\nそして地面はもちこたえる" : p.brother > 0.5 ? "弟も" : p.fall > 0.5 ? "日射しに倒れた父" : "暑さの中の畑"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "また家へ\n贈り物なしで" : p.stop > 0.5 ? "ドアで止められた" : p.walk > 0.9 ? "保管場所" : "クリスマス・イブ\nドーニャ・マリアが町へ出る"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `午前${M.hm(p.min)}
信号:${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
チカーノ運動 · Transición`;
      case 'skill': return "Q1 + Q2:15% · Q3 + Q4:35%\n内容 + 言語";
    }
    return '';
  },
});
