// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "황야에서" : u < 0.6 ? `Grange에서 ${M.GRANGE_WEEKS}주` : "집, 변해서"}
폭풍과 거침 · 피난처와 예절`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `장소: ${k ? M.PLACES[k - 1] : '…'}
때: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "언덕을 내려가, 해 질 녘에\n파티에서 죽은 남자의 집으로" : "언덕 위: Sheridan 집\n아래: 골목";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `구절 ${M.USHER_MARKS}개 중 ${k}개가 작용 중
분위기: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `오후 ${hm(t)}시
하늘 ${Math.round(100 * M.skyB(t))}% · 황야 ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "방\n→ 그 안의 여자"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "꼭대기에서\n“a vast and awesome world”" : `오르는 중: ${Math.round(100 * p.climb)}%
참나무, 그다음 소나무`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: 새벽, 다리에서
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: 한밤, 거리에서
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "안개는\n법원의 혼란을 상징함" : "“Fog everywhere”\n법원에서 가장 짙음";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\n길: 의무" : "“The darkest evening of the year”\n숲: 휴식"; }
      case 'stage': return "Trifles (1916), 도입부\n남자들: 난로 · 여자들: 문";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "세부 사항 → 기능 → 주장\n방어할 수 있는 해석" : `세부 사항 ${M.CLAIM_MARKS}개 중 ${Math.min(Math.floor(p.go), M.CLAIM_MARKS)}개를 모음`; }
    }
    return '';
  },
});
