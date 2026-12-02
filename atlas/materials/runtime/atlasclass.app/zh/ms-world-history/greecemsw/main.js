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
      case 'sea': return `图中显示 ${M.POLEIS.length} 个城邦和 ${M.COLONIES.length} 个殖民地
希腊移民乘船前往新的城市`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "大流士的舰队驶向雅典" : "薛西斯的大军向南进发"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `表决：${v.yes} 票赞成，${v.no} 票反对
${v.yes > v.no ? "提案通过" : "提案未通过"}` : "公民大会正在辩论\n只有公民可以投票"; }
      case 'sparta': return `${M.SPARTA.kings} 位国王 · ${M.SPARTA.elders} 位长老 · ${M.SPARTA.ephors} 位监察官
希洛人的数量远远多于斯巴达人`;
      case 'golden': return `已立起的柱子：${M.colsUp(c)} 根，共 ${M.COLS} 根
建于 ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
亚历山大在${s[0]}`; }
      default: return '';
    }
  },
});
