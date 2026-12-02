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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.out.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "Jepun: 日本" : `${M.ABROAD[k].name}: dari ${M.ABROAD[k].year}`; }
      case 'reg': { const l = M.LEVELS[M.turn(s, 'reg', M.LEVELS.length).k]; return `${l.name}: ${l.say}
ke ${l.to}`; }
      case 'promo': { const p = M.promoU(M.U(s, 'promo')); return `khalayak: baris ${M.FLYER.audience + 1}
${p.also > 0.5 && p.back < 0.5 ? `turut dijemput: baris ${M.FLYER.also + 1}` : "siapa lagi yang dijemput?"}`; }
      case 'views': { const p = M.viewsU(M.U(s, 'views')); return p.tie > 0.5 && p.back < 0.5 ? `kedua-duanya bersetuju: ${M.VIEWS[0].points[M.AGREE]}` : "Aya dan Ken: dua pandangan"; }
      case 'loan': { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return `${l.w}: ${l.en}
dari ${l.from}`; }
      case 'te': { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return `${t.dict} → ${t.te}\n${t.rule}`; }
      case 'chain': { const v = M.chainU(M.U(s, 'chain')), n = v.filter(x => x > 0.5).length; return `${n} daripada ${M.CHAIN.length} perbuatan
kala: ${M.CHAIN.at(-1).w}`; }
      case 'day': { const d = M.dayU(M.U(s, 'day')); let k = -1; d.up.forEach((v, i) => { if (v > 0.5) k = i; }); return `${Math.floor(d.now)}:00\n${k < 0 ? "hari bermula" : `${M.DAY[k].say}: ${M.DAY[k].en}`}`; }
      case 'genko': { const k = M.turn(s, 'genko', M.RULES.length).k; return `peraturan ${k + 1} daripada ${M.RULES.length}
${M.RULES[k].rule}`; }
      case 'ne': { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return `${n.words.join('')}\n${n.end}: ${n.does}`; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).k; return `bahagian ${k + 1} daripada ${M.EMAIL.parts.length}
${M.EMAIL.parts[k].name}`; }
      case 'story': { const v = M.storyU(M.U(s, 'story')); let k = 0; v.forEach((x, i) => { if (x > 0.5) k = i; }); return `gambar ${k + 1}: ${M.STORY[k].join} (${M.STORY[k].en})
${M.STORY[k].pic}`; }
      case 'rubric': { const t = M.WRITING.tasks[M.rubricU(M.U(s, 'rubric')).k]; return `${t.name}: ${M.POINTS[0]} markah
${t.rows.map(r => r[1]).join(' + ')}`; }
    }
    return '';
  },
});
