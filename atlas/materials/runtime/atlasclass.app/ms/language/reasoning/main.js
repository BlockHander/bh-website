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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `langkah ${k + 1} daripada ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "satu tuntutan" : "tesis"}
${M.CLAIMS} tuntutan, satu tesis`; }
      case 'twoways': return "atas: tesis dahulu, kemudian sebab-sebabnya\nbawah: sebab-sebab, sampai kepada tesis";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `ulasan: ${Math.round(M.PLANKS * p.build)} daripada ${M.PLANKS} papan
${p.climb >= 1 ? "pembaca sampai kepada tuntutan" : "rumusan berputar dan kekal di tempat"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "langkah yang hilang, dinyatakan:\napa yang membantu sekali akan sentiasa membantu" : `langkah ${M.GAP.missing + 1} daripada ${M.GAP.stones}: hilang
pembaca tidak dapat meneruskan`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} ayat, satu bingkai
berulang: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} kaedah pengembangan
${M.METHODS.filter(m => m.core).length} dinamakan dalam CED (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "deduksi: hukum → epal ini\n“I will not have that apple”" : `induksi: ${M.APPLES.tried} kes → satu hukum
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `susunan kepentingan
yang terkuat terakhir`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `selepas ayat ${M.DRAFT.right}: ia sesuai
ia menerangkan ayat sebelumnya` : `selepas ayat ${M.DRAFT.wrong}?
tiada apa-apa di situ untuk diterangkannya`; }
    }
    return '';
  },
});
