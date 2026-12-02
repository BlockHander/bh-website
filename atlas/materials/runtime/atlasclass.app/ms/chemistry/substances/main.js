// Chapter 3: properties of substances and mixtures, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(2)}e${e}`; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ifm': return `ikatan hidrogen sekarang  ${M.hbonds(c).length / 3}
antara ${M.WATER_N} molekul`;
      case 'piston': { const V = M.gasV(c), T = M.gasT(c); return `n ${M.GAS.n.toFixed(4)} mol   V ${V.toFixed(3)} L   T ${T.toFixed(0)} K
P = nRT/V  ${M.gasP(M.GAS.n, T, V).toFixed(3)} atm`; }
      case 'mb': { const T = M.mbT(c); return `N₂ pada T ${T.toFixed(0)} K
kelajuan paling berkemungkinan ${M.vPeak(M.MB.M, T).toFixed(0)} m/s   KE purata ${sci(M.keAvg(T))} J`; }
      case 'real': { const p = M.realP(c); return `P ${p.toFixed(0)} atm   T ${M.REAL.T} K
PV/nRT   CO₂ ${M.zAtP(M.REAL.gases.CO2, p).toFixed(3)}   He ${M.zAtP(M.REAL.gases.He, p).toFixed(3)}   unggul 1`; }
      case 'chrom': { const f = M.chromFront(c); return `hadapan pelarut ${f.toFixed(2)} cm
A ${(M.CHROM.spots[0].rf * f).toFixed(2)} cm   B ${(M.CHROM.spots[1].rf * f).toFixed(2)} cm   Rf ${M.CHROM.spots.map(s => s.rf.toFixed(2)).join(", ")}`; }
      case 'spec': { const lg = M.specLog(c), l = 10 ** lg; return `λ ${sci(l)} m   ${M.region(lg).name}
ν ${sci(M.nu(l))} s⁻¹   E ${sci(M.Ephoton(l))} J`; }
      case 'beer': { const k = M.beerC(c), A = M.absorb(k); return `c ${sci(k)} M   A = εbc ${A.toFixed(3)}
dipancarkan ${(100 * M.transmit(A)).toFixed(1)} %`; }
      default: return '';
    }
  },
});
