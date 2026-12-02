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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `bukti: ${k} daripada ${M.EVIDENCE.length} butiran
${k ? `${M.EVIDENCE[k - 1].kind}, dari ${M.EVIDENCE[k - 1].who}` : "huraian · dialog · tingkah laku"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `perspektif ${t.k + 1} daripada ${M.VIEWS.length}: ${v.who}
dibentuk oleh ${v.shaped}`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `katanya: ${w.said}
ia menunjukkan: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "baris 16: jangkaan itu pecah" : `jangkaan: ${p.build.filter(b => b > 0.5).length} daripada ${M.CORY.length} blok
dibina oleh “we people on the pavement”`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
bertindak atau tidak bertindak: kedua-duanya bukti`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} daripada ${M.STAVES}
Scrooge berubah; Fred tidak`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "epifani: satu ayat\n“driven and derided by vanity”" : "pencarian itu semakin terang\nberansur-ansur, halaman demi halaman";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `sama: ${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "apa yang dilakukannya: memegang railing" : "apa yang difikirkannya: melarikan diri";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
${M.EXAM.points} mata keseluruhannya`;
    }
    return '';
  },
});
