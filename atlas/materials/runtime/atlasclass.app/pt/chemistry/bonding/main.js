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
força resultante: ${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   6 vizinhos cada
deslizamento ${h.s.toFixed(2)} íon${h.s > 0.95 ? ": cargas iguais ficam frente a frente" : ''}`; }
      case 'metal': return `fileiras deslocadas ${M.slideAt(t).toFixed(2)} átomo
cobre e latão deslizam · aço trava em ${M.slideAt(t, 0.16).toFixed(2)}`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `etapa ${i + 1} de ${M.LEWIS.steps}
elétrons de valência ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `ordens de ligação N–O ${k.join(' · ')}
carga formal do N +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} domínios: ${S.n - S.lone.length} ligações, ${S.lone.length} isolados
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O inclinada ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}° em relação ao campo
CO₂ sem dipolo resultante: gira livremente`;
      case 'sigma': { const tw = M.etheneTwist(t); return `etano girado ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
eteno torcido ${(tw * 180 / Math.PI).toFixed(0)}°  sobreposição π ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
