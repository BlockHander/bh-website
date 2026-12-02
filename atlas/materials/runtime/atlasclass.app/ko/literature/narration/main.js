// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
보는 것 ${m.sees}; 아는 것 ${m.knows}`; }
      case 'voice': return "Poe가 쓰고, 서술자가 말한다\n자신이 미쳤다고 생각하는 “you”에게";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `${a.i + 1}행: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} beat${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} dash${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "결혼 십 년 뒤의 Jane이 독자에게 돌아섬" : `거리: ${M.distName(M.distU(M.U(s, 'distance')))}
보이는 세부 사항: ${M.DETAILS}개 중 ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))}개`;
      case 'stream': return "끊김 없이 이어지는 생각\n지금 → Bourton → Peter Walsh → 지금";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `읽은 단어: ${M.TONE_WORDS.length}개 중 ${k}개
어조: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `서술자의 단어: ${M.tilesIn(u, M.DICTION.gilman.length)}
평범한 단어: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} 문장, ${M.CLAUSES.length} 절, 주동사 없음
“fog” ${M.FOG_ALL}번, ${M.FOG_OPEN} 절이 그것으로 시작함`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `${M.DUCHESS.lines.length}행 중 ${a.line}행
대상: ${d.name}`; }
      case 'gap': return `말하는 것: 침착함
보여 주는 것: 동요의 표시 ${M.AGIT_N}개 중 ${M.agitIn(M.U(s, 'gap'))}개`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `${i + 1}행: ${M.RUINED_WHO[i] === 'friend' ? "친구" : '’Melia'}
친구 ${M.RUIN_COUNT.friend}행 · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "빨간색: 그때의 소년, 파란색: 지금의 남자\n측정이 아니라 설명을 위한 그림";
    }
    return '';
  },
});
