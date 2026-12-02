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
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.out.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "Japan: 日本" : `${M.ABROAD[k].name}:来自 ${M.ABROAD[k].year}`; }
      case 'reg': { const l = M.LEVELS[M.turn(s, 'reg', M.LEVELS.length).k]; return `${l.name}:${l.say}
到 ${l.to}`; }
      case 'promo': { const p = M.promoU(M.U(s, 'promo')); return `读者对象:第 ${M.FLYER.audience + 1} 行
${p.also > 0.5 && p.back < 0.5 ? `同样受邀:第 ${M.FLYER.also + 1} 行` : "还邀请了谁?"}`; }
      case 'views': { const p = M.viewsU(M.U(s, 'views')); return p.tie > 0.5 && p.back < 0.5 ? `双方一致:${M.VIEWS[0].points[M.AGREE]}` : "Aya 和 Ken:2 种观点"; }
      case 'loan': { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return `${l.w}:${l.en}
来自 ${l.from}`; }
      case 'te': { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return `${t.dict} → ${t.te}\n${t.rule}`; }
      case 'chain': { const v = M.chainU(M.U(s, 'chain')), n = v.filter(x => x > 0.5).length; return `${n} / ${M.CHAIN.length} 个动作
时态:${M.CHAIN.at(-1).w}`; }
      case 'day': { const d = M.dayU(M.U(s, 'day')); let k = -1; d.up.forEach((v, i) => { if (v > 0.5) k = i; }); return `${Math.floor(d.now)}:00\n${k < 0 ? "一天开始了" : `${M.DAY[k].say}: ${M.DAY[k].en}`}`; }
      case 'genko': { const k = M.turn(s, 'genko', M.RULES.length).k; return `第 ${k + 1} / ${M.RULES.length} 条规则
${M.RULES[k].rule}`; }
      case 'ne': { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return `${n.words.join('')}\n${n.end}: ${n.does}`; }
      case 'email': { const k = M.emailU(M.U(s, 'email')).k; return `第 ${k + 1} / ${M.EMAIL.parts.length} 部分
${M.EMAIL.parts[k].name}`; }
      case 'story': { const v = M.storyU(M.U(s, 'story')); let k = 0; v.forEach((x, i) => { if (x > 0.5) k = i; }); return `图 ${k + 1}:${M.STORY[k].join}(${M.STORY[k].en})
${M.STORY[k].pic}`; }
      case 'rubric': { const t = M.WRITING.tasks[M.rubricU(M.U(s, 'rubric')).k]; return `${t.name}:${M.POINTS[0]} 分
${t.rows.map(r => r[1]).join(' + ')}`; }
    }
    return '';
  },
});
