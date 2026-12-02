// Chapter 5: Civil War and Reconstruction, 1844–1877, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;
const STILL = 19;   // the reduced-motion moment: mid-war on the cover, the Cession taken, Mexico City held, seven states out

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'grow', 'mex', 'elec', 'war', 'eman', 'recon'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}\n${M.phaseOf(y)}`; }
      case 'grow': { const y = M.growYear(c); return `${Math.floor(y)}
1844년 이후 추가: ${M.sq(M.areaBy(y))}`; }
      case 'mex': { const d = M.mexDate(c); const b = [...M.MEX_BATTLES].reverse().find(x => d >= x.when); return `${M.mon(d)}${b ? `\nlatest: ${b.name}` : ''}`; }
      case 'bal': { const y = M.balYear(c), n = M.stateCount(y); return `${Math.floor(y)}
자유주 ${n.free} · 노예주 ${n.slave}
상원 ${2 * n.free} – ${2 * n.slave}`; }
      case 'sect': { const u = (c / M.SECT.run) % 1; if (u < 0.45) { const i = Math.min(4, Math.floor((u - 0.04) / 0.07)); const r = M.SHARES[Math.max(0, i)]; return `${r[0]}: 연방 ${r[1]}% · 남부 연합 ${r[2]}%`; }
        const y = Math.min(1877, Math.floor(1830 + 47 * M.smooth(0.45, 0.88, u))); return `${y}: 이민자 ${M.IMMIG[y].toLocaleString('en-US')}명`; }
      case 'party': { const u = (c / M.PARTY.run) % 1, j = Math.max(0, Math.min(3, Math.floor((u - 0.05) / 0.17))), v = M.VOTES[j]; return `${v.year}: ${v.won} 당선
${v.rows.map(r => `${r[1]} ${r[2]}%`).join(' · ')}`; }
      case 'elec': { const u = M.elecU(c); if (u < 0.44) return `1860년 11월 6일
${M.CANDS.map(k => `${k.name} ${M.evOf(k.k)}`).join(' · ')}`;
        const d = M.secDate(u), n = M.CSA.filter(s => d >= M.SECEDE[s]).length; return `${M.mon(d)}
탈퇴한 주: ${M.CSA.length}개 중 ${n}개`; }
      case 'war': { const d = M.warDate(c), b = [...M.BATTLES].reverse().find(x => d >= x.when); return `${M.mon(d)}${b ? `\nlatest: ${b.name}` : ''}`; }
      case 'eman': return `${M.mon(M.emanDate(c))}\n${M.stepOf(M.EMAN_STEPS, M.emanDate(c))}`;
      case 'recon': { const d = M.reconDate(c), st = M.CSA.map(s => M.reconStatus(s, d)); return `${M.mon(d)}
군정 ${st.filter(x => x === 'mil').length} · 복귀 ${st.filter(x => x === 'readm').length} · 되찾음 ${st.filter(x => x === 'redeem').length}`; }
      case 'crop': { const y = M.cropYear(c), ph = M.cropPhase(c); return `${y + 1}년차 · ${M.cropStep(c)}
마지막 결산 때 진 빚: $${Math.round(M.owedAfter(ph >= 0.95 ? y + 1 : y))}`; }
      case 'tl': return `${Math.min(M.TL.to, Math.floor(M.tlYear(c)))}`;
      default: return '';
    }
  },
});
