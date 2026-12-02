// Chapter 2: derivatives, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 3) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 1.7 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pair': { const x = M.pairX(c); return `x ${f(x)}   f(x) ${f(M.g(x))}
斜率 f′(x) ${f(M.dg(x))}`; }
      case 'sec': { const h = M.secH(c); return `h ${f(h)} s   割线斜率 ${f(M.secSlope(h))} m/s
t = 1 处的切线斜率:  2.000 m/s`; }
      case 'cool': { const h = M.coolH(c); return `h ${f(h, 2)} min   对称差商 ${f(M.symDiff(M.T, M.COOL.at, h))}
表格估计值 ${f(M.ESTIMATE, 2)}   T′(7) ${f(M.dT(M.COOL.at))} °C/min`; }
      case 'diff': { const h = M.diffH(c), s = k => { const F = M.FAILS.find(x => x.key === k).f, q = v => Math.abs(v) > 99 ? (v < 0 ? '−' : ' ') + '>99' : f(v, 2); return `${q(M.leftSlope(F, h))} | ${q(M.rightSlope(F, h))}`; };
        return `h ${f(h)}   左 | 右割线斜率
尖点(角点) ${s('corner')}   尖峰 ${s('cusp')}
竖直切线 ${s('vert')}   跳跃 ${s('jump')}`; }
      case 'cube': { const dx = M.cubeDx(c); return `x 2   Δx ${f(dx)}
ΔV/Δx ${f(M.cubeRate(dx))}   3x² ${M.cubeSlope}`; }
      case 'sum': { const x = M.sumX(c); return `x ${f(x, 2)}   u′ ${f(M.du(x), 2)}   v′ ${f(M.dv(x), 2)}
(u + v)′ ${f(M.du(x) + M.dv(x), 2)}`; }
      case 'trig': { const x = M.sinX(c), a = M.expA(c); return `x ${f(x, 2)}   sin 的斜率 ${f(Math.cos(x))} = cos x
eˣ ${f(Math.exp(a))}   斜率 ${f(Math.exp(a))}`; }
      case 'prod': { const dx = M.prodDx(c); return `Δx ${f(dx)}   ΔA/Δx ${f(M.prodRate(dx))}
f′g + fg′ = ${M.PROD_RATE}`; }
      case 'quot': { const x = M.quotX(c); return `x ${f(x, 2)}   q ${f(M.q(x))}
斜率 q′ ${f(M.dq(x))}`; }
      case 'tan': { const x = M.tanX(c); return `x ${f(x, 2)}   tan x ${f(Math.tan(x))}
斜率 sec² x ${f(M.sec2(x))}`; }
    }
    return '';
  },
});
