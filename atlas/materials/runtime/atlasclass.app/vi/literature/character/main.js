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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `bằng chứng: ${k} trong ${M.EVIDENCE.length} chi tiết
${k ? `${M.EVIDENCE[k - 1].kind}, từ ${M.EVIDENCE[k - 1].who}` : "mô tả · đối thoại · hành vi"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `góc nhìn ${t.k + 1} trong ${M.VIEWS.length}: ${v.who}
được định hình bởi ${v.shaped}`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `ông nói: ${w.said}
điều đó cho thấy: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "dòng 16: kỳ vọng bị phá vỡ" : `kỳ vọng: ${p.build.filter(b => b > 0.5).length} trong ${M.CORY.length} khối
được dựng bởi “we people on the pavement”`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
hành động hay không hành động: đều là bằng chứng`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} trong ${M.STAVES}
Scrooge thay đổi; Fred thì không`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "epiphany: một câu\n“driven and derided by vanity”" : "cuộc tìm kiếm sáng dần lên\ntừ từ, từng trang một";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `điểm chung: ${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "điều cô làm: nắm lan can" : "điều cô nghĩ: trốn thoát";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
${M.EXAM.points} điểm tất cả`;
    }
    return '';
  },
});
