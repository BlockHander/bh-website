// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `都市国家${M.POLEIS.length}、植民市${M.COLONIES.length}を表示
ギリシャ人の移住者が新しい都市へ船出する`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "ダレイオスの艦隊がアテネへ向かう" : "クセルクセスの軍が南へ進む"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `賛成${v.yes}、反対${v.no}
${v.yes > v.no ? "動議は可決" : "動議は否決"}` : "民会が議論する\n投票できるのは市民だけ"; }
      case 'sparta': return `王${M.SPARTA.kings}人・長老${M.SPARTA.elders}人・エフォロス${M.SPARTA.ephors}人
ヘイロタイはスパルタ人よりはるかに多い`;
      case 'golden': return `立った柱：${M.COLS}本中${M.colsUp(c)}本
${M.span(...M.PARTH.built)}に建設`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
アレクサンドロスは${s[0]}`; }
      default: return '';
    }
  },
});
