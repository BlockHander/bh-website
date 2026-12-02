// Chapter 1: character, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `证据：${k} / ${M.EVIDENCE.length} 个细节
${k ? `${M.EVIDENCE[k - 1].kind}，自${M.EVIDENCE[k - 1].who}起` : "描写 · 对话 · 行为"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `视角 ${t.k + 1} / ${M.VIEWS.length}：${v.who}
由 ${v.shaped} 塑造`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `他说：${w.said}
这表明：${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "第 16 行：期待被打破" : `期待：${p.build.filter(b => b > 0.5).length} / ${M.CORY.length} 块
由 “we people on the pavement” 构成`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
行动或不行动：都是证据`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `第 ${Math.min(Math.floor(x), M.STAVES)} 章 / 共 ${M.STAVES} 章（stave）
Scrooge 在变；Fred 不变`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "顿悟：一句话\n“driven and derided by vanity”" : "追寻变得明亮\n逐渐地，一页一页地";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `共同点：${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}；Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "她的行动：抓住栏杆" : "她的想法：逃离";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
共 ${M.EXAM.points} 分`;
    }
    return '';
  },
});
