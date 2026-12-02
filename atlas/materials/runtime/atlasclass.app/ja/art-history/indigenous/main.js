// Unit 5 of AP Art History: the Indigenous Americas, 1000 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${M.UNIT.works}作品中${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length}作品が完成`;
      case 'mesa': return `${M.monthOf(u)}：正午の太陽の高さ${Math.round(M.noonAlt(u))}°
${M.sunlit(u) ? "部屋に届く" : "張り出した岩に遮られる"}`;
      case 'yax': return `まぐさ石${M.YAX.lintels.join(', ')}
${M.YAX.dedicated} CEに奉献`;
      case 'machu': return `約${M.MACHU.alt.toLocaleString('en-US')} m上
作業の最大${M.MACHU.under}%が地下`;
      case 'bag': return `ビーズ${M.BAG.beads}粒中${Math.round(M.beadU(u) * M.BAG.beads)}粒を縫いつけ
革にビーズ細工`;
      case 'hide': return `中央にサンダンス
縁に狩り`;
      case 'head': return `約${M.HEAD.h} × ${M.HEAD.w} cm
ケツァルの羽根数百枚`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "地震：インカの壁は残る" : y >= M.CUSCO.convent[0] ? "インカの壁の上の修道院" : "インカの神殿"}`; }
      case 'maize': return `粒${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)}個を打ち出し
打ち出し細工（レプッセ）：裏から`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
すべてトカプ`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `${M.TEMPLO.phases}段階中${M.phaseU(u)}段階目
それぞれ前の上に築かれる`;
      case 'mask': return `${M.openU(u) > 0.5 ? "開いた状態：内側の顔" : "閉じた状態：外側の生き物"}`;
      case 'chavin': return `ランソン約${M.CHAVIN.lanzon} m
約${M.CHAVIN.alt.toLocaleString('en-US')} m上`;
      case 'serpent': return `長さ約${M.SERPENT.ft.toLocaleString('en-US')} ft
頭は${Math.round(M.sunsetAz)}°の方向`;
    }
    return '';
  },
});
