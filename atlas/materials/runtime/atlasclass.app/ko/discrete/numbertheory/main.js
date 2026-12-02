// Chapter 5 of Discrete Math: number theory, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 9,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `${M.START} + ${M.ADD} = ${M.START + M.ADD}
≡ ${M.END} (mod ${M.CLOCK})`;
      case 'sieve': { const k = M.sieveAt(t(s, 'sieve')).k; return k < M.SIEVERS.length ? `${M.SIEVERS[k]}(으)로 체질하는 중` : `${M.SIEVE_N} 이하의 소수 ${M.PRIMES.length}개`; }
      case 'gcd': return `gcd(${M.GA}, ${M.GB}) = ${M.GCD}
lcm = ${M.LCM}`;
      case 'table': { const r = M.tableAt(t(s, 'table')).r + 1; return `${r}행
${r} · ${M.inverse(r, M.P7)} ≡ 1 (mod 7)`; }
      case 'powers': { const k = Math.max(1, M.powersAt(t(s, 'powers')).k); return `3^${k} ≡ ${M.POWERS[k - 1]} (mod 7)`; }
      case 'rsa': return `n = ${M.RSA.n}, e = ${M.RSA.e}, d = ${M.RSA.d}
${M.RSA.m} → ${M.RSA.c} → ${M.RSA.back}`;
    }
    return '';
  },
});
