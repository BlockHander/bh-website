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
    if (sc === 'gaul') return page.look?.helv ? `헬베티족: ${M.HELV.long} × ${M.HELV.wide} 마일
불탄 도시 ${M.HELV.oppida}개` : `Gallia est omnis divisa in partes tres
지금: ${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `카이사르 ${D.ref}: ${D.words.length} 낱말
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "격과 일치"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "강"}
말뚝 쌍 간격 ${M.BRIDGE.between}피트`; }
    if (sc === 'druids') return `druides · equites · plebes
수련 최대 ${M.DRUIDS.years}년`;
    return '';
  },
});
