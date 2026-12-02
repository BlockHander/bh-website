// Chapter 3: enzymes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): the molecule at the top of the lower barrier, inhibitors half in
  state: (clock, reduced) => ({ c: reduced ? 5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'barrier': { const x = M.barX(c); return `G ${f1(M.G(x, M.BAR.cat))} kJ/mol
barrera ${M.BAR.cat} frente a ${M.BAR.uncat} kJ/mol`; }
      case 'mm': { const S = M.sNow(c); return `[S] ${f1(S)} µM   v₀ ${f1(M.v(S))} µM/s
Km ${M.MM.Km} µM   Vmax ${M.MM.Vmax} µM/s`; }
      case 'es': return `productos ${LIVE.made}
kcat = Vmax / [E]t`;
      case 'lb': return `α = α′ = ${f2(M.alphaNow(c))}
Km competitiva ${f1(M.alphaNow(c) * M.MM.Km)} µM`;
      case 'allo': return `K0.5 ${f1(M.kNow(c))} mM
v₀/Vmax a ${M.ALLO.K} mM: ${Math.round(M.vAllo(M.ALLO.K, M.kNow(c)) * 100)}%`;
    }
    return '';
  },
});
