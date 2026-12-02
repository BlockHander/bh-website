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
      case 'map': return `${M.WAR.start}: Spanyol kehilangan ${M.WAR.lost.slice(0, 2).join(' and ')}
dan ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "sebelum karya-karya unit ini"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\nsang raksasa berhenti" : "“el pueblo de hojas”\ntercerai-berai oleh setiap angin"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\njawabannya" : "“Eres los Estados Unidos”\napostrof kepada sang pemburu"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${Math.min(Math.floor(p.count + 0.001), M.SYL)} dari ${M.SYL} suku kata
asonansi ${M.ASSONANCE} pada baris genap`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `bingkai ${k}: ${M.FRAMES[k - 1]}` : "siapa yang menceritakan kisahnya?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "sang putra berburu di monte" : t < M.TIMES.half ? "satu tembakan; sang ayah terus bekerja" : t < M.TIMES.three - 30 ? "sang ayah mencari" : t < M.DAY[1] - 10 ? "berjalan pulang “bersama” putranya" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "bukti → pengarang, periode → tema\ndinilai isi + bahasa" : `${Math.min(Math.floor(p.go), M.SKILL_MARKS)} dari ${M.SKILL_MARKS} frasa terkumpul`; }
    }
    return '';
  },
});
