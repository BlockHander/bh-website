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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `langkah ${k + 1} dari ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "sebuah klaim" : "tesis"}
${M.CLAIMS} klaim, satu tesis`; }
      case 'twoways': return "atas: tesis lebih dulu, lalu alasan-alasannya\nbawah: alasan-alasannya, tiba pada tesis";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `komentar: ${Math.round(M.PLANKS * p.build)} dari ${M.PLANKS} papan
${p.climb >= 1 ? "pembaca sampai pada klaim" : "ringkasan berputar dan tetap di tempat"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "langkah yang hilang, dinyatakan:\nwhat helped once will always help" : `langkah ${M.GAP.missing + 1} dari ${M.GAP.stones}: hilang
pembaca tidak bisa melanjutkan`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} kalimat, satu kerangka
diulang: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} metode pengembangan
${M.METHODS.filter(m => m.core).length} disebut dalam CED (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "deduksi: hukum → apel ini\n“I will not have that apple”" : `induksi: ${M.APPLES.tried} kasus → sebuah hukum
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `urutan kepentingan
yang terkuat terakhir`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `setelah kalimat ${M.DRAFT.right}: cocok
ia menjelaskan kalimat sebelumnya` : `setelah kalimat ${M.DRAFT.wrong}?
tidak ada yang bisa dijelaskannya`; }
    }
    return '';
  },
});
