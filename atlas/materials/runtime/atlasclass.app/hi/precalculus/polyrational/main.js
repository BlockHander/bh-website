// Chapter 1: polynomial and rational functions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { if (!Number.isFinite(x)) return 'undefined'; const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const a = M.sec0(c), b = a + M.W0; return `अंतराल [${f(a)}, ${f(b)}]
औसत परिवर्तन दर ${f(M.aroc(M.p0, a, b))}`; }
      case 'tandem': { const x = M.pt1(c); return `x ${f(x)}   f(x) ${f(M.f1(x))}
${Math.abs(x) > 1 ? 'increasing' : 'decreasing'}`; }
      case 'rates': { const h = M.h2(c); return `h ${f(h, 3)}
बायाँ ढाल ${f(M.aroc(M.f2, M.A2 - h, M.A2), 3)}   दायाँ ढाल ${f(M.aroc(M.f2, M.A2, M.A2 + h), 3)}`; }
      case 'linquad': return `2x + 1 में परिवर्तन: ${M.D1L.map(d => f(d, 0)).join(', ')}
x² − 4x + 5 में परिवर्तन: ${M.D1Q.map(d => f(d, 0)).join(', ')}`;
      case 'polyrate': { const x = M.x4(c); return `x ${f(x)}   p(x) ${f(M.p4(x))}
परिवर्तन दर ${f(M.r4(x))}`; }
      case 'complex': { const q = M.q5(c), { real, v } = M.pair5(q); return `q ${f(q)}
x² + q के शून्यक: ${real ? `±${f(v)}` : `±${f(v)}i`}`; }
      case 'endpoly': { const s = M.zoom6(c), [X, Y] = M.WIN6; return `खिड़की |x| ≤ ${f(X * s, 1)}, |y| ≤ ${f(Y * s ** 3, 0)}
x = ${f(X * s, 1)} पर p(x)/(−x³): ${f(M.p6(X * s) / M.lead6(X * s), 3)}`; }
      case 'endrat': { const x = M.far7(c); return `x ±${f(x)}
${f(M.r7a(x), 3)}   ${f(M.r7b(x), 3)}   तिर्यक रेखा से ${f(M.r7c(x) - M.slant11(x), 3)} दूर`; }
      case 'ratzero': { const x = M.x8(c), y = M.r8(x); return `x ${f(x)}   r(x) ${f(y)}
चिह्न ${Number.isFinite(y) ? (y > 0 ? '+' : y < 0 ? '−' : '0') : 'undefined'}`; }
      case 'vasym': { const h = M.h9(c); return `r(−1 ∓ h) ${f(M.r9(-1 - h), 1)}, ${f(M.r9(-1 + h), 1)}
r(2 ∓ h) ${f(M.r9(2 - h), 1)}, ${f(M.r9(2 + h), 1)}`; }
      case 'holes': { const h = M.h10(c); return `x ${f(2 - h, 3)}   r(x) ${f(M.r10(2 - h), 3)}
x ${f(2 + h, 3)}   r(x) ${f(M.r10(2 + h), 3)}`; }
      case 'equiv': { const x = M.x11(c); return `x ${f(x)}   r(x) ${f(M.r11(x))}
x + 2 = ${f(M.slant11(x))}   gap ${f(M.REM11 / (x - M.D11))}`; }
      case 'transform': { const p = M.tf12(c), d = M.dom12(p), r = M.range12(p); return `h ${f(p.h)}  k ${f(p.k)}  a ${f(p.a)}  b ${f(p.b)}
प्रांत [${f(d[0])}, ${f(d[1])}]   परिसर [${f(r[0])}, ${f(r[1])}]`; }
      case 'select': { const t = M.t13(c); return `t ${f(t)} s   h ${f(M.m13(t))} m
मॉडल का प्रांत 0 ≤ t ≤ ${f(M.LAND13)}`; }
      case 'model': { const x = M.x14(c); return `x ${f(x)} in   ${f(M.L14 - 2 * x)} × ${f(M.W14 - 2 * x)} आधार
V ${f(M.V14(x), 1)} in³`; }
    }
    return '';
  },
});
