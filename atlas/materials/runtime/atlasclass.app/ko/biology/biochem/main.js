// Chapter 1: chemistry of life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): every scene mid-way through something it shows
  state: (clock, reduced) => ({ c: reduced ? 47 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': return `보이는 수소 결합  ${LIVE.hb}
분자  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   상승 높이 ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   각각 가해진 열 ${Math.round(M.HEAT.P * t)} J
물 ${f1(M.temp(M.HEAT.cWater, t))} °C   에탄올 ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "탈수 축합" : 'hydrolysis'}
사슬 속 단위체 ${j + 1}   결합 ${j}   방출된 물 ${j}`; }
      case 'carb': return `직선형   당 ${LIVE.lin}개, 끝 1개
가지형 당 ${LIVE.br}개, 끝 ${LIVE.ends}개`;
      case 'fat': return `포화: C=C 0개, 촘촘히 쌓임, 고체
불포화: 각 C=C 1개, 꺾임, 액체`;
      case 'strand': return `추가된 뉴클레오타이드  ${M.strandCycle(c)}
5′ → 3′ 방향으로 길어짐`;
      case 'helix': { const s = M.HELIX.seq; return `염기쌍 ${s.length}개   G–C ${f1(M.gcPercent(s))}%
수소 결합 ${M.hbTotal(s)}개`; }
      case 'peptide': return `추가된 아미노산  ${M.peptideCycle(c)}
N 말단 → C 말단`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
