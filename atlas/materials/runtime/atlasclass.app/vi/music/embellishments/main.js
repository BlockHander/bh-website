// Chapter 6: embellishments and motives (nonchord tones, suspensions, motivic transformation, sequences), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const sh = n => T.show(n, false);
// the nonchord tone a playhead at beat t is on (or the last one passed), for the example scenes
const nctAt = (list, t) => list.filter(n => n.t <= t + 1e-6).at(-1);
const nctLine = n => n ? `${sh(n.n)}: ${n.name}${n.fig ? ` ${n.fig}` : ''}
${M.moveWord(n.in)} vào, ${M.moveWord(n.out)} ra` : "âm hợp âm";

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['rhythm'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return nctLine(nctAt(M.OPEN.ncts, M.U(s, 'open') * (M.OPEN.beats + 1)));
      case 'nct': { const k = page.lit, g = M.G[k]; if (!g || g.pedal) return `nốt kéo dài ${sh(M.PEDAL.n)}
va chạm với ${M.PEDAL.against.join(', ')}`; return nctLine(g.ncts[0]); }
      case 'bass': return `bè trầm: ${M.BASSLINE.loN.map(n => sh(n.n)).join(', ')} qua
nốt móc đơn không nhấn`;
      case 'sus': { const a = M.susAt(s); return `${a.T.fig}: ${M.PHASE[a.ph]}
chữ số ${a.T.figs.join(' · ')}`; }
      case 'chain': return `${M.CHAIN.ncts.map(n => n.fig).join(', ')}
bè trầm đi xuống theo bậc`;
      case 'motive': { const a = M.motiveAt(s, (page.look.rhythm ?? 0) > 0.5); return `${a.x.name}\n${a.x.ns.map(x => sh(x.n)).join(' ')}`; }
      case 'mseq': { const a = M.seqAt(s); return `${a.k < M.SEQ.length ? `statement ${a.k + 1}` : 'cadence'}
xuống một bậc mỗi lần`; }
      case 'hseq': { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return `${M.HSEQ_RN[k].replace('o', '°')} · gốc ${sh(M.rootOf(M.HSEQ[k]))}
các âm gốc xuống một quãng 5, lên một quãng 4`; }
    }
    return '';
  },
});
