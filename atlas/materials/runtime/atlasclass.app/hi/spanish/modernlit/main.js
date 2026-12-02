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
      case 'map': return `${M.WAR.start}: स्पेन ${M.WAR.lost.slice(0, 2).join(' and ')} खो देता है
और ${M.WAR.lost.slice(2).join(' and ')}`;
      case 'movements': { const y = Math.floor(M.tlYear(M.U(s, 'movements'))), w = M.WORKS.filter(x => x.y <= y).at(-1); return `${y}\n${w ? `${w.who}, ${w.what}` : "इकाई की कृतियों से पहले"}`; }
      case 'marti': { const p = M.martiU(M.U(s, 'marti')); return p.line > 0.9 ? "“los árboles se han de poner en fila”\nदैत्य रुक जाता है" : "“el pueblo de hojas”\nहर हवा से बिखरा हुआ"; }
      case 'roosevelt': { const p = M.rooseveltU(M.U(s, 'roosevelt')); return p.god > 0.5 ? "“falta una cosa: Dios!”" : p.am > 0.05 ? "“Mas la América nuestra…”\nउत्तर" : "“Eres los Estados Unidos”\nशिकारी के नाम संबोधन"; }
      case 'machado': { const p = M.machadoU(M.U(s, 'machado')); return `octosílabo: ${M.SYL} में से ${Math.min(Math.floor(p.count + 0.001), M.SYL)} अक्षर
सम पंक्तियों में स्वरानुप्रास ${M.ASSONANCE}`; }
      case 'unamuno': { const k = Math.min(Math.floor(M.unamunoU(M.U(s, 'unamuno')).frames + 0.001), M.FRAMES.length); return k ? `फ़्रेम ${k}: ${M.FRAMES[k - 1]}` : "कहानी कौन सुना रहा है?"; }
      case 'quiroga': { const t = M.quirogaT(M.U(s, 'quiroga')); return `${M.hm(t)}\n${t < M.TIMES.shot ? "बेटा monte में शिकार करता है" : t < M.TIMES.half ? "एक गोली; पिता काम करता रहता है" : t < M.TIMES.three - 30 ? "पिता खोजता है" : t < M.DAY[1] - 10 ? "अपने बेटे “के साथ” घर चलना" : "“Pues ese padre va solo.”"}`; }
      case 'skill': { const p = M.skillU(M.U(s, 'skill')); return p.claim > 0.5 ? "प्रमाण → लेखक, काल → विषय\nविषयवस्तु + भाषा के अंक" : `${M.SKILL_MARKS} में से ${Math.min(Math.floor(p.go), M.SKILL_MARKS)} वाक्यांश जुटाए गए`; }
    }
    return '';
  },
});
