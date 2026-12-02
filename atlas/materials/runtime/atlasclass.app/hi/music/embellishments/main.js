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
${M.moveWord(n.in)} में, ${M.moveWord(n.out)} से बाहर` : "कॉर्ड स्वर";

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['rhythm'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return nctLine(nctAt(M.OPEN.ncts, M.U(s, 'open') * (M.OPEN.beats + 1)));
      case 'nct': { const k = page.lit, g = M.G[k]; if (!g || g.pedal) return `पेडल ${sh(M.PEDAL.n)}
${M.PEDAL.against.join(', ')} से टकराता है`; return nctLine(g.ncts[0]); }
      case 'bass': return `बास: ${M.BASSLINE.loN.map(n => sh(n.n)).join(', ')} पासिंग
बिना एक्सेंट वाले आठवें नोट`;
      case 'sus': { const a = M.susAt(s); return `${a.T.fig}: ${M.PHASE[a.ph]}
फ़िगर ${a.T.figs.join(' · ')}`; }
      case 'chain': return `${M.CHAIN.ncts.map(n => n.fig).join(', ')}
बास सीढ़ी-दर-सीढ़ी उतरता है`;
      case 'motive': { const a = M.motiveAt(s, (page.look.rhythm ?? 0) > 0.5); return `${a.x.name}\n${a.x.ns.map(x => sh(x.n)).join(' ')}`; }
      case 'mseq': { const a = M.seqAt(s); return `${a.k < M.SEQ.length ? `statement ${a.k + 1}` : 'cadence'}
हर बार एक सीढ़ी नीचे`; }
      case 'hseq': { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return `${M.HSEQ_RN[k].replace('o', '°')} · रूट ${sh(M.rootOf(M.HSEQ[k]))}
रूट 5th नीचे, 4th ऊपर`; }
    }
    return '';
  },
});
