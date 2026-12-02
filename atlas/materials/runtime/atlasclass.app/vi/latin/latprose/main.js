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
    if (sc === 'gaul') return page.look?.helv ? `Helvetii: ${M.HELV.long} × ${M.HELV.wide} dặm
${M.HELV.oppida} thị trấn bị đốt` : `Gallia est omnis divisa in partes tres
hiện tại: ${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `Caesar ${D.ref}: ${D.words.length} từ
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "các cách và sự hợp"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "con sông"}
các cặp cách nhau ${M.BRIDGE.between} ft`; }
    if (sc === 'druids') return `druides · equites · plebes
huấn luyện tới ${M.DRUIDS.years} năm`;
    return '';
  },
});
