// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `膜受容体 ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
ステロイド ${t < 2.6 ? "膜を通過する" : t < 5.2 ? "受容体に結合した状態" : t < 7.3 ? "DNA上：遺伝子がオン" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP はピークの ${Math.round(100 * M.campOn(t))}%
活性型  ${n[0]} → ${n[1]} → ${n[2]} キナーゼ → ${n[3]} 酵素`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `リガンド ${on(M.ligandIn(t))}
中継: 正常 ${on(M.ligandIn(t))} · 遮断 · 常時オン`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} 分   血糖 ${Math.round(M.glucose(t))} mg/dL
インスリン ${Math.round(M.insulin(t))} µU/mL   インスリンなしの場合 ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `収縮 ${M.pulseNo(t)} / ${M.POS.n}
強さ 初回の ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} 倍` : "出産：伸展が終わり、ループが止まる"; }
      case 'cycle': { const h = M.cycleH(s); return `${f(h % M.CYCLE_H)} 時間目 / ${M.CYCLE_H}   期 ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
細胞 ${c.cells}   染色体 ${c.chromosomes}   染色分体 ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `${f(h % M.CYCLE_H)} 時間   期 ${M.PHASES[M.phaseAt(h)].plain}
サイクリン ${f(M.cyclin(h), 2)}   MPF 活性 ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `腫瘍内の細胞 ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
