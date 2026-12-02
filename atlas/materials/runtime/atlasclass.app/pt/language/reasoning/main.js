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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `passo ${k + 1} de ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "uma afirmação" : "a tese"}
${M.CLAIMS} afirmações, uma tese`; }
      case 'twoways': return "acima: primeiro a tese, depois os motivos\nabaixo: os motivos, chegando à tese";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `comentário: tábuas ${Math.round(M.PLANKS * p.build)} de ${M.PLANKS}
${p.climb >= 1 ? "o leitor chega à afirmação" : "o resumo dá voltas e fica onde está"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "o passo que falta, enunciado:\no que ajudou uma vez sempre ajudará" : `passo ${M.GAP.missing + 1} de ${M.GAP.stones}: faltando
o leitor não consegue seguir`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `frases: ${M.FREEDOMS.length}, uma só moldura
repetida: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `métodos de desenvolvimento: ${M.METHODS.length}
citados no CED: ${M.METHODS.filter(m => m.core).length} (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "dedução: a lei → esta maçã\n“I will not have that apple”" : `indução: ${M.APPLES.tried} casos → uma lei
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `ordem de importância
o mais forte por último`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `depois da frase ${M.DRAFT.right}: encaixa
explica a frase anterior` : `depois da frase ${M.DRAFT.wrong}?
não há nada ali para ela explicar`; }
    }
    return '';
  },
});
