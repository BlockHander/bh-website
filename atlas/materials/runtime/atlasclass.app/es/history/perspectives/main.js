// Chapter 7 of AP European History: 19th-century perspectives and political developments (nationalism, unification,
// the alliances, Darwin and modernity, the New Imperialism, the arts), c. 1815–1914, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => `${Math.floor(y)}`;
const e = x => x ? `\n${yr(x.y)}: ${x.text}` : '';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['ally'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'uni': { const y = M.uniYear(c); return `${yr(y)}${e(M.uniEvent(y))}`; }
      case 'ally': { const y = M.allyYear(c); return `${yr(y)}${e(M.allyEvent(y))}`; }
      case 'ctx': { const y = M.ctxYear(c), r = M.ctxEvent(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}` : "\nel Congreso de Viena, 1814–1815"}`; }
      case 'nat': { const f = M.formNow(c); return `${f.name}: ${f.what}\n${f.who}`; }
      case 'tree': { const u = M.treeU(c); return `${u < 0.98 ? "descendencia con modificación" : "las especies vivas: las puntas que llegaron arriba"}
Darwin, El origen de las especies, ${M.TREE.origin}`; }
      case 'mod': { const y = M.modYear(c), d = M.ideaNow(y); return `${yr(y)}${d ? `\n${d.who}, ${yr(d.y)}` : ''}`; }
      case 'afr': { const y = M.afrYear(c); return `${Math.round(y)}${e(M.afrEvent(y))}`; }
      case 'emp': { const y = M.empYear(c), a = M.answerNow(y); return `${Math.round(y)}${a ? `\n${a.y}: ${a.name}` : ''}`; }
      case 'art': { const a = M.easelNow(c); return `${a.name}, ${a.when}\n${a.work}`; }
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(x => x.y <= y).pop(); return `${yr(y)}${last ? `   más reciente: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
