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
    if (sc === 'gaul') return page.look?.helv ? `Helvecios: ${M.HELV.long} × ${M.HELV.wide} millas
${M.HELV.oppida} ciudades quemadas` : `Gallia est omnis divisa in partes tres
ahora: ${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `César ${D.ref}: ${D.words.length} palabras
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "casos y concordancia"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "el río"}
pares a ${M.BRIDGE.between} pies de distancia`; }
    if (sc === 'druids') return `druides · equites · plebes
formación de hasta ${M.DRUIDS.years} años`;
    return '';
  },
});
