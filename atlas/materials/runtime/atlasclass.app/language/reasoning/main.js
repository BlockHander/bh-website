// Chapter 3: reasoning and organization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `step ${k + 1} of ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? 'a claim' : 'the thesis'}\n${M.CLAIMS} claims, one thesis`; }
      case 'twoways': return 'above: thesis first, then the reasons\nbelow: the reasons, arriving at the thesis';
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `commentary: ${Math.round(M.PLANKS * p.build)} of ${M.PLANKS} planks\n${p.climb >= 1 ? 'the reader reaches the claim' : 'summary goes round and stays put'}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? 'the missing step, stated:\nwhat helped once will always help' : `step ${M.GAP.missing + 1} of ${M.GAP.stones}: missing\nthe reader cannot go on`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} sentences, one frame\nrepeated: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} methods of development\n${M.METHODS.filter(m => m.core).length} named in the CED (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? 'deduction: the law → this apple\n“I will not have that apple”' : `induction: ${M.APPLES.tried} cases → a law\n“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `order of importance\nstrongest last`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `after sentence ${M.DRAFT.right}: it fits\nit explains the sentence before it` : `after sentence ${M.DRAFT.wrong}?\nnothing there for it to explain`; }
    }
    return '';
  },
});
