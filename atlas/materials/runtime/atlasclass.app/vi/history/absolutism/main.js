// Chapter 3 of AP European History: Absolutism and Constitutionalism, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mil = x => `${(x / 1e6).toFixed(2)} million`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['rev'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),   // every run is 30 s: 0.75 of each, all drawn (Sweden still absolute)
  readout({ c }, page) {
    switch (page.scene) {
      case 'gov': { const y = M.govYear(c), r = M.regimeAt(y); return `${Math.round(y)}${r ? `\n${r.y}, ${r.name}: ${r.text}` : ''}`; }
      case 'challenges': { const y = M.govYear(c), e = M.challengeAt(y); return `${Math.round(y)}${e ? `\n${e.name}, ${e.y}: ${e.text}` : ''}`; }
      case 'crown': { const y = M.crownYear(c), e = M.engAt(y); return `${Math.round(y)}\n${e.y}: ${e.text}`; }
      case 'econ': { const r = M.cropOf(0, c); return `năm ${M.farmYear(c) + 1} của chu kì luân canh: cánh đồng 1 là ${r.name}
${r.role}`; }
      case 'atl': { const l = M.legAt(M.frac(c / M.RUN)); return `${l.name}: ${l.cargo}
rời châu Phi, 1501–1866: khoảng ${mil(M.EMBARKED)}`; }
      case 'dutch': { const y = M.nlYear(c), e = M.nlAt(y); return `${Math.round(y)}${e ? `\n${e.y}, ${e.name}: ${e.text}` : ''}`; }
      case 'louis': { const y = M.balYear(c), w = M.warAt(y), e = M.balAt(y); return `${Math.round(y)}: ${w ? w.name : "hòa bình"}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'court': return "quý tộc vào triều đình · các quan intendant ra các tỉnh\nthuế về tay nhà vua · một đội quân thường trực";
      case 'east': { const y = M.eastYear(c), e = M.eastAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
