// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.out.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "Japón: 日本" : `${M.ABROAD[k].name}: desde ${M.ABROAD[k].year}`; }
      case 'reg': { const l = M.LEVELS[M.turn(s, 'reg', M.LEVELS.length).k]; return `${l.name}: ${l.say}
a ${l.to}`; }
      case 'promo': { const p = M.promoU(M.U(s, 'promo')); return `destinatarios: línea ${M.FLYER.audience + 1}
${p.also > 0.5 && p.back < 0.5 ? `también invitados: línea ${M.FLYER.also + 1}` : "¿quién más está invitado?"}`; }
      case 'views': { const p = M.viewsU(M.U(s, 'views')); return p.tie > 0.5 && p.back < 0.5 ? `ambos coinciden: ${M.VIEWS[0].points[M.AGREE]}` : "Aya y Ken: dos puntos de vista"; }
      case 'loan': { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return `${l.w}: ${l.en}
de ${l.from}`; }
      case 'te': { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return `${t.dict} → ${t.te}\n${t.rule}`; }
      case 'chain': { const v = M.chainU(M.U(s, 'chain')), n = v.filter(x => x > 0.5).length; return `${n} de ${M.CHAIN.length} acciones
el tiempo: ${M.CHAIN.at(-1).w}`; }
      case 'day': { const d = M.dayU(M.U(s, 'day')); let k = -1; d.up.forEach((v, i) => { if (v > 0.5) k = i; }); return `${Math.floor(d.now)}:00\n${k < 0 ? "comienza el día" : `${M.DAY[k].say}: ${M.DAY[k].en}`}`; }
      case 'genko': { const k = M.turn(s, 'genko', M.RULES.length).k; return `regla ${k + 1} de ${M.RULES.length}
${M.RULES[k].rule}`; }
      case 'ne': { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return `${n.words.join('')}\n${n.end}: ${n.does}`; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).k; return `parte ${k + 1} de ${M.EMAIL.parts.length}
${M.EMAIL.parts[k].name}`; }
      case 'story': { const v = M.storyU(M.U(s, 'story')); let k = 0; v.forEach((x, i) => { if (x > 0.5) k = i; }); return `imagen ${k + 1}: ${M.STORY[k].join} (${M.STORY[k].en})
${M.STORY[k].pic}`; }
      case 'rubric': { const t = M.WRITING.tasks[M.rubricU(M.U(s, 'rubric')).k]; return `${t.name}: ${M.POINTS[0]} puntos
${t.rows.map(r => r[1]).join(' + ')}`; }
    }
    return '';
  },
});
