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
      case 'map': return `${M.WAR.start}: España pierde ${M.WAR.lost.slice(0, 2).join(' and ')}
y ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "antes de las obras de la unidad"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\nel gigante se detiene" : "“el pueblo de hojas”\ndispersado por cada viento"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\nla respuesta" : "“Eres los Estados Unidos”\napóstrofe al cazador"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${Math.min(Math.floor(p.count + 0.001), M.SYL)} de ${M.SYL} sílabas
asonancia ${M.ASSONANCE} en los versos pares`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `marco ${k}: ${M.FRAMES[k - 1]}` : "¿quién cuenta la historia?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "el hijo caza en el monte" : t < M.TIMES.half ? "un disparo; el padre sigue trabajando" : t < M.TIMES.three - 30 ? "el padre busca" : t < M.DAY[1] - 10 ? "camina a casa “con” su hijo" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "evidencia → autor, periodo → tema\npuntuado: contenido + lengua" : `${Math.min(Math.floor(p.go), M.SKILL_MARKS)} de ${M.SKILL_MARKS} frases reunidas`; }
    }
    return '';
  },
});
