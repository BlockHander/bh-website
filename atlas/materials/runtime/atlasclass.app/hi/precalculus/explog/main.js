// Chapter 2: exponential and logarithmic functions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { if (!Number.isFinite(x)) return 'undefined'; const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: seconds into every scene's loop; with reduced motion each scene holds its STILL moment (model.js)
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'open': { const u = M.open(c); return `x ${f(u)}   2ˣ ${f(M.exp2(u))}
log₂ ${f(M.exp2(u))} = ${f(u)}`; }
      case 'seq': { const { k } = M.seqStep(c); return `n ${k} → ${k + 1}
a: ${M.arith(k)} + ${M.D} = ${M.arith(k + 1)}   g: ${f(M.geom(k), 3)} × ${M.R} = ${f(M.geom(k + 1), 3)}`; }
      case 'lin': { const x = M.win(c); return `[${f(x)}, ${f(x + M.DX)}]
f: +${f(M.lin(x + M.DX) - M.lin(x))}   g: +${f(M.expo(x + M.DX) - M.expo(x))}, ×${f(M.expo(x + M.DX) / M.expo(x))}`; }
      case 'exp': { const b = M.b3(c); return `b ${f(b, 3)}
${b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant'}   b² ${f(b * b, 3)}`; }
      case 'shift': { const k = M.k4(c); return `k ${f(k)}
2ˣ⁺ᵏ = ${f(2 ** k, 3)} · 2ˣ`; }
      case 'decay': { const t = M.age5(c); return `t ${Math.round(t).toLocaleString('en-US')} वर्ष
C(t) ${f(M.c14(t), 1)}%   ${f(t / M.HALF)} अर्ध-आयु`; }
      case 'resid': { const j = M.pick6(c); return `घंटा ${M.HOURS[j]}: संख्या ${M.COUNTS[j]}
अवशिष्ट: रैखिक ${f(M.RES_LIN[j], 1)}   चरघातांकी ${f(M.RES_EXP[j], 1)}`; }
      case 'comp': { const x = M.x7(c), g = M.g7(x); return `x ${f(x)}   g(x) ${f(g)}
f(g(x)) ${f(M.f7(g), 3)}`; }
      case 'inv': { const v = M.c8(c), r = Math.sqrt(v); return `c ${f(v)}   x² = c, x = ±${f(r, 3)} पर
f⁻¹(${f(v)}) = ${f(r, 3)}`; }
      case 'scale': { const u = M.u9(c); return `c ${f(10 ** u)}
log₁₀ c ${f(u, 3)}`; }
      case 'swap': { const w = M.w10(c); return w < 0.5 ? `y = 2ˣ पर: (3, 8)
अदला-बदली ${Math.round(w * 100)}%` : `y = log₂ x पर: (8, 3)
अदला-बदली हुई ${Math.round(w * 100)}%`; }
      case 'log': { const u = M.u11(c); return `x ${f(2 ** u, 3)}
log₂ x ${f(u, 3)}`; }
      case 'lshift': { const k = M.k12(c); return `k ${f(k)}
log₂(kx) = ${f(Math.log2(k), 3)} + log₂ x`; }
      case 'solve': { const v = M.c13(c), x = M.solve13(v); return `c ${f(v)}   x = log₂(c/3) = ${f(x, 3)}
3 · 2ˣ > c, x > ${f(x, 3)} के लिए`; }
      case 'lmodel': { const x = M.x14(c); return `सप्ताह ${f(x, 1)}
ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x = ${f(M.logHat(x), 1)}`; }
      case 'semi': { const x = M.x15(c), y = M.expHat(x); return `x ${f(x)}   ŷ ${f(y, 1)}
log₁₀ ŷ ${f(Math.log10(y), 3)}`; }
    }
    return '';
  },
});
