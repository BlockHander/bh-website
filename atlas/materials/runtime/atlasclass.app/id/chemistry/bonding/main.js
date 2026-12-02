// Chapter 2: compound structure and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'types': { const B = M.typesNow(t); return `${B.a}–${B.b}   ΔEN = ${f(M.dEN(B.a, B.b))}
${B.kind}`; }
      case 'pe': { const r = M.peR(t); return `r ${r.toFixed(0)} pm   E ${f(M.EH2(r), 0)} kJ/mol
gaya total: ${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   masing-masing 6 tetangga
geser ${h.s.toFixed(2)} ion${h.s > 0.95 ? ": muatan sejenis saling berhadapan" : ''}`; }
      case 'metal': return `baris bergeser ${M.slideAt(t).toFixed(2)} atom
tembaga, kuningan menggeser · baja macet pada ${M.slideAt(t, 0.16).toFixed(2)}`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `langkah ${i + 1} dari ${M.LEWIS.steps}
elektron valensi ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `orde ikatan N–O ${k.join(' · ')}
muatan formal N +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} domain: ${S.n - S.lone.length} ikatan, ${S.lone.length} pasangan bebas
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O miring ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}° dari medan
CO₂ tanpa dipol total: berputar bebas`;
      case 'sigma': { const tw = M.etheneTwist(t); return `etana diputar ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
etena terpuntir ${(tw * 180 / Math.PI).toFixed(0)}°  tumpang tindih π ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
