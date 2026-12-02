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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.out.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? 'Japan: 日本' : `${M.ABROAD[k].name}: from ${M.ABROAD[k].year}`; }
      case 'reg': { const l = M.LEVELS[M.turn(s, 'reg', M.LEVELS.length).k]; return `${l.name}: ${l.say}\nto ${l.to}`; }
      case 'promo': { const p = M.promoU(M.U(s, 'promo')); return `audience: line ${M.FLYER.audience + 1}\n${p.also > 0.5 && p.back < 0.5 ? `also invited: line ${M.FLYER.also + 1}` : 'who else is invited?'}`; }
      case 'views': { const p = M.viewsU(M.U(s, 'views')); return p.tie > 0.5 && p.back < 0.5 ? `both agree: ${M.VIEWS[0].points[M.AGREE]}` : 'Aya and Ken: two views'; }
      case 'loan': { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return `${l.w}: ${l.en}\nfrom ${l.from}`; }
      case 'te': { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return `${t.dict} → ${t.te}\n${t.rule}`; }
      case 'chain': { const v = M.chainU(M.U(s, 'chain')), n = v.filter(x => x > 0.5).length; return `${n} of ${M.CHAIN.length} actions\nthe tense: ${M.CHAIN.at(-1).w}`; }
      case 'day': { const d = M.dayU(M.U(s, 'day')); let k = -1; d.up.forEach((v, i) => { if (v > 0.5) k = i; }); return `${Math.floor(d.now)}:00\n${k < 0 ? 'the day begins' : `${M.DAY[k].say}: ${M.DAY[k].en}`}`; }
      case 'genko': { const k = M.turn(s, 'genko', M.RULES.length).k; return `rule ${k + 1} of ${M.RULES.length}\n${M.RULES[k].rule}`; }
      case 'ne': { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return `${n.words.join('')}\n${n.end}: ${n.does}`; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).k; return `part ${k + 1} of ${M.EMAIL.parts.length}\n${M.EMAIL.parts[k].name}`; }
      case 'story': { const v = M.storyU(M.U(s, 'story')); let k = 0; v.forEach((x, i) => { if (x > 0.5) k = i; }); return `picture ${k + 1}: ${M.STORY[k].join} (${M.STORY[k].en})\n${M.STORY[k].pic}`; }
      case 'rubric': { const t = M.WRITING.tasks[M.rubricU(M.U(s, 'rubric')).k]; return `${t.name}: ${M.POINTS[0]} points\n${t.rows.map(r => r[1]).join(' + ')}`; }
    }
    return '';
  },
});
