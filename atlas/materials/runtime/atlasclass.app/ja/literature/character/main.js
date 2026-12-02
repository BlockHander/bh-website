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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `根拠:${M.EVIDENCE.length}個の細部のうち${k}個
${k ? `${M.EVIDENCE[k - 1].kind}、${M.EVIDENCE[k - 1].who}から` : "描写 · 会話 · 行動"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `視点 ${t.k + 1}/${M.VIEWS.length}:${v.who}
${v.shaped}に形づくられる`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `彼の言葉:${w.said}
それが示すもの:${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "16行目:期待が崩れる" : `期待:${M.CORY.length}個のブロックのうち${p.build.filter(b => b > 0.5).length}個
“we people on the pavement” が積み上げた`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
行動も不作為も、どちらも根拠`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)}/${M.STAVES}
Scrooge は変わる。Fred は変わらない`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "エピファニー:たった1つの文\n“driven and derided by vanity”" : "探求が輝きを増す\nページを追って、少しずつ";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `共通点:${M.SHARED.join('; ')}
Laertes は${M.FOILS.laertes.trait}。Hamlet は${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "彼女の行動:手すりを握りしめる" : "彼女の思い:逃げ出すこと";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
全部で${M.EXAM.points}点`;
    }
    return '';
  },
});
