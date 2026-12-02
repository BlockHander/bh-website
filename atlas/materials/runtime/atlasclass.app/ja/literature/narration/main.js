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
        return `${m.name}:${m.who}
見えるもの:${m.sees}、知っていること:${m.knows}`; }
      case 'voice': return "Poe がページを書き、narrator がそれを語る\n自分を狂っていると思っている “you” に向けて";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `${a.i + 1}行目:${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} beat${M.MAN_BEATS[a.i] > 1 ? 's' : ''}(${M.MAN_BEATS[a.i] - 1} dash${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "結婚して10年の Jane が、読み手に向きなおる" : `距離:${M.distName(M.distU(M.U(s, 'distance')))}
見せられた細部:${M.DETAILS}のうち${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))}`;
      case 'stream': return "途切れずにつづく1本の思考\nいま → Bourton → Peter Walsh → いま";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `読んだ語:${M.TONE_WORDS.length}のうち${k}
tone:${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `narrator の語:${M.tilesIn(u, M.DICTION.gilman.length)}
ふつうの語:${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES}文、${M.CLAUSES.length}節、主動詞なし
“fog” ${M.FOG_ALL}回、${M.FOG_OPEN}節がそれで始まる`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `${M.DUCHESS.lines.length}行のうち${a.line}行目
話題:${d.name}`; }
      case 'gap': return `言うこと:落ち着き
示すもの:動揺のしるし${M.AGIT_N}個のうち${M.agitIn(M.U(s, 'gap'))}個`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `${i + 1}行目:${M.RUINED_WHO[i] === 'friend' ? "friend" : '’Melia'}
friend ${M.RUIN_COUNT.friend}行 · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "赤:少年、そのとき・青:男、いま\n測定ではなく、イラスト";
    }
    return '';
  },
});
