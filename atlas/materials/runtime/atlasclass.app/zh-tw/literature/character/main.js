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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `證據:${M.EVIDENCE.length} 個細節中的 ${k} 個
${k ? `${M.EVIDENCE[k - 1].kind}，自${M.EVIDENCE[k - 1].who}起` : "描述 · 對話 · 行為"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `觀點 ${t.k + 1}/${M.VIEWS.length}:${v.who}
受 ${v.shaped} 影響`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `他說:${w.said}
這顯示:${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "第 16 行:期待破滅" : `期待:${M.CORY.length} 個方塊中的 ${p.build.filter(b => b > 0.5).length} 個
由 “we people on the pavement” 築成`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
行動或不行動:兩者都是證據`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `第 ${Math.min(Math.floor(x), M.STAVES)} 章（共 ${M.STAVES} 章）
Scrooge 改變了;Fred 沒有`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "頓悟（epiphany）:一個句子\n“driven and derided by vanity”" : "追尋逐漸變亮\n一頁一頁地";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `共同點:${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait};Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "她做的事:抓住欄杆" : "她想的事:逃離";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
共 ${M.EXAM.points} 分`;
    }
    return '';
  },
});
