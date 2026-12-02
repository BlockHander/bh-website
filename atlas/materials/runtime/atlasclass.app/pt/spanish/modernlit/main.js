// Chapter 5: La Generación del 98 y el Modernismo, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return `${M.WAR.start}: a Espanha perde ${M.WAR.lost.slice(0, 2).join(' and ')}
e ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "antes das obras da unidade"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\no gigante para" : "“el pueblo de hojas”\nespalhado por todo vento"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\na resposta" : "“Eres los Estados Unidos”\napóstrofe ao caçador"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${Math.min(Math.floor(p.count + 0.001), M.SYL)} de ${M.SYL} sílabas
assonância ${M.ASSONANCE} nos versos pares`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `moldura ${k}: ${M.FRAMES[k - 1]}` : "quem conta a história?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "o filho caça no monte" : t < M.TIMES.half ? "um tiro; o pai segue trabalhando" : t < M.TIMES.three - 30 ? "o pai procura" : t < M.DAY[1] - 10 ? "voltando para casa “com” o filho" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "evidência → autor, período → tema\nnota de conteúdo + linguagem" : `${Math.min(Math.floor(p.go), M.SKILL_MARKS)} de ${M.SKILL_MARKS} frases reunidas`; }
    }
    return '';
  },
});
