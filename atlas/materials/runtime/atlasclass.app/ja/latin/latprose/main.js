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
    if (sc === 'gaul') return page.look?.helv ? `ヘルウェティイ族:${M.HELV.long} × ${M.HELV.wide} マイル
${M.HELV.oppida} の町が焼かれた` : `Gallia est omnis divisa in partes tres
現在:${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `カエサル ${D.ref}:${D.words.length} 語
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "格と一致"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "川"}
${M.BRIDGE.between} ft 間隔の組`; }
    if (sc === 'druids') return `druides · equites · plebes
修業は最長 ${M.DRUIDS.years} 年`;
    return '';
  },
});
