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
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "世紀開端"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS} 年的喪期⏎Adela:${p.go > 0.5 ? "在門口" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS} 位演員,扮演每個角色⏎那個男人:${f > 0.8 ? "一條狗" : f > 0.3 ? "變成一條狗" : "一個男人"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "“entre los cinco tricornios”⏎被押往監獄" : p.guards > 0.3 ? "榆樹⏎“codo con codo”" : "“va a Sevilla a ver los toros”⏎自由"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `第 ${Math.min(Math.floor(p.count), 8)} 個,共 8 個音節⏎半諧韻 ${M.ASSONANCE}${p.ties > 0.5 ? " 在每個偶數行" : ''}`; }
      case 'city': return "自由詩、首語重複⏎“Sucede que …”";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `Guillén ${M.WORKS[2].year}:兩位祖父⏎Morejón ${M.WORKS[7].year}:${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento⏎“yo” 對 “tú”";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5⏎一滴眼淚"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "線索 → 時期 → 主題⏎Lorca,1928 年" : `第 ${Math.min(Math.floor(p.go), M.CLUES)} 條線索,共 ${M.CLUES} 條`; }
    }
    return '';
  },
});
