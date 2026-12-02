// Chapter 5: land and water use, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 7.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'commons': { const n = M.cows(c); return `소 ${n}마리   각 ${F(M.perCow(n), 1)} L   합계 ${r(M.total(n))} L
소 한 마리 더: 주인 ${F(M.gainToHerder(n), 1)} L, 목초지 ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `서 있는 나무 ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)}/${M.N_TREES}
${s.rain > 0.05 ? "비: 벌거벗은 구획이 침식됩니다" : up ? (s.u > 0.5 ? "구획이 다시 자라는 중" : "숲이 온전함") : "구획이 벌채됨"}`; }
      case 'green': { const y = M.grYear(c); return `${Math.round(y)}년
세계 곡물 수확량 ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `질소 시비량 ${M.FERT.applied} kg/ha
흡수 ${M.N_UPTAKE}   용탈 또는 씻겨 나감 ${M.N_LOST}`;
      case 'irrig': return `잃는 양: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
농업은 사람이 쓰는 담수의 약 ${pc(M.AG_SHARE)}를 사용합니다`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `${gg}세대
내성 ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: 동물 ${M.CAFO.n}마리, 가두어 놓고 곡물과 콩을 먹임
목초지: 같은 ${M.CAFO.n}마리, 훨씬 더 넓은 땅에서`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `휴식 없이 방목: 풀 ${pc(M.overGrass(u))}
윤환 방목: 무리는 구획 ${M.padHerd(u) + 1}에, 모든 구획 ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `${F(t, 1)}년   자원량 ${r(N)}천 t
재생 ${r(M.regrow(N))}   어획 ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "매립과 복원" : `${M.STRIP.n} 중 ${s.k + 1} 노천 채굴`}
광석의 금속 ${F(100 * M.ORE.grade, 1)}%: 금속 1 t당 광석 ${M.rockPer(M.ORE.grade)} t`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `우물의 지하수면 ${F(w, 2)} m
염수 ${r(M.iface(M.GH.well, h))} m 아래   우물 ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `발자국 ${M.FOOT.per} gha   생물 수용력 1인당 ${M.FOOT.bio} gha
지구 ${F(M.EARTHS, 2)}개   365일 중 ${Math.floor(M.footDay(c)) + 1}일째`;
      case 'yield': return `재생 ${M.YLD.R}/년   수확 ${r(M.harvest(c))}/년
자원량 ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} 유출 ${String(v.run).padStart(2)}%   침투 ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `${Math.round(d)}일째   진딧물 식물당 ${r(M.aphids(d))}마리
한계 ${M.IPM.thr}   방제 없음: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "내리막 이랑: 토양이 쓸려 감\n계단식 밭: 각 계단에 물이 머묾";
      case 'aqua': return `양식업: 수생 동물 생산의 ${pc(M.AQUA.share)} (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `나무 ${M.STAND.n}그루, ${m}그루 벌채 표시
바닥의 연료 ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
