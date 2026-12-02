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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `bước ${k + 1} trên ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "một luận điểm" : "luận đề"}
${M.CLAIMS} luận điểm, một luận đề`; }
      case 'twoways': return "trên: luận đề trước, rồi đến các lý do\ndưới: các lý do, đi tới luận đề";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `phần bình luận: ${Math.round(M.PLANKS * p.build)} / ${M.PLANKS} tấm ván
${p.climb >= 1 ? "người đọc tới được luận điểm" : "phần tóm tắt đi vòng và đứng yên một chỗ"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "bước còn thiếu, được nói ra:\nwhat helped once will always help" : `bước ${M.GAP.missing + 1} trên ${M.GAP.stones}: thiếu
người đọc không thể đi tiếp`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} câu, một khung
lặp lại: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} phương thức triển khai
${M.METHODS.filter(m => m.core).length} được nêu trong CED (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "suy diễn: quy luật → quả táo này\n“I will not have that apple”" : `quy nạp: ${M.APPLES.tried} trường hợp → một quy luật
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `thứ tự quan trọng
mạnh nhất đặt cuối`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `sau câu ${M.DRAFT.right}: khớp
nó giải thích câu đứng trước` : `sau câu ${M.DRAFT.wrong}?
không có gì ở đó để nó giải thích`; }
    }
    return '';
  },
});
