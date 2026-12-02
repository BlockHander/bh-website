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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `paso ${k + 1} de ${M.STEPS}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "una afirmación" : "la tesis"}
${M.CLAIMS} afirmaciones, una tesis`; }
      case 'twoways': return "arriba: primero la tesis, luego las razones\nabajo: las razones, que llegan a la tesis";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `comentario: ${Math.round(M.PLANKS * p.build)} de ${M.PLANKS} tablones
${p.climb >= 1 ? "el lector llega a la afirmación" : "el resumen da vueltas y se queda en su sitio"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "el paso que falta, enunciado:\nlo que ayudó una vez ayudará siempre" : `paso ${M.GAP.missing + 1} de ${M.GAP.stones}: falta
el lector no puede seguir`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} oraciones, un solo marco
repetido: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} métodos de desarrollo
${M.METHODS.filter(m => m.core).length} nombrados en el CED (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "deducción: la ley → esta manzana\n“I will not have that apple”" : `inducción: ${M.APPLES.tried} casos → una ley
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `orden de importancia
lo más fuerte al final`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `después de la oración ${M.DRAFT.right}: encaja
explica la oración anterior` : `¿después de la oración ${M.DRAFT.wrong}?
no hay nada que explicar`; }
    }
    return '';
  },
});
