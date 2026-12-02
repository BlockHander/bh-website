// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "世紀の幕開け"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS}年の喪
アデラ：${p.go > 0.5 ? "扉のところで" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS}人の俳優、すべての役
男：${f > 0.8 ? "犬" : f > 0.3 ? "犬になる" : "男"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "「entre los cinco tricornios」\n牢へ" : p.guards > 0.3 ? "ニレの木\n「codo con codo」" : "「va a Sevilla a ver los toros」\n自由"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `8音節のうち${Math.min(Math.floor(p.count), 8)}
母音韻 ${M.ASSONANCE}${p.ties > 0.5 ? " 偶数行ごとに" : ''}`; }
      case 'city': return "自由詩、首句反復\n「Sucede que …」";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `ギジェン${M.WORKS[2].year}：二人の祖父
モレホン${M.WORKS[7].year}：${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento\n「yo」対「tú」";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5\n一粒の涙"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "手がかり → 時代 → 主題\nロルカ、1928年" : `${M.CLUES}のうち${Math.min(Math.floor(p.go), M.CLUES)}の手がかり`; }
    }
    return '';
  },
});
