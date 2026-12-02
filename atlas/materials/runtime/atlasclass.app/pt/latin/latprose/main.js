// Chapter 1: reading Latin prose, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['helv'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const sc = page.scene;
    if (sc === 'gaul') return page.look?.helv ? `Helvécios: ${M.HELV.long} × ${M.HELV.wide} milhas
${M.HELV.oppida} cidades queimadas` : `Gallia est omnis divisa in partes tres
agora: ${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `César ${D.ref}: ${D.words.length} palavras
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "casos e concordância"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "o rio"}
pares a ${M.BRIDGE.between} pés de distância`; }
    if (sc === 'druids') return `druides · equites · plebes
treinamento de até ${M.DRUIDS.years} anos`;
    return '';
  },
});
