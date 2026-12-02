// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} 毫秒：${mv(M.vAt(t))}
閾值 ${mv(M.AP.thresh)} · 靜止 ${mv(M.AP.rest)}`; }
      case 'twins': return `共有基因：同卵 100%，異卵 50%，收養 0%
假設的相關`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `第 ${k - 1} 代：${M.SEL.row} 個中有 ${M.SELN[k - 1]} 個帶有此特質（${pc(M.SELP[k - 1])}）
假設：帶有者留下的後代多一倍`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `每分鐘 ${Math.round(M.hrAt(u))} 下
${M.hrPhase(u)}（假設）`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "促效劑：模仿 · 拮抗劑：阻斷\n再攝取抑制劑：使其留在間隙中";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
荷爾蒙：緩慢、廣泛、持久`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `胼胝體 ${p.cut ? 'cut' : 'intact'}
${p.cut ? `說不出任何東西；左手找到${M.WORD}` : `說出「${M.WORD}」`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
警覺度 ${pc(M.alertAt(h))} · 褪黑激素 ${pc(M.melAt(h))}（示意）`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} 小時 ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} 分：${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `強度 ${x.toFixed(1)}：在 ${Math.round(M.detect(x))}% 的試驗中被偵測到
握著 ${Math.round(w)} 公克：察覺到 ${M.jnd(w).toFixed(1)} 公克的變化`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
大腦解讀三者的比例`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz 在從蝸頂到蝸底的 ${pc(M.placeOf(f))} 處達到峰值
聽覺範圍 ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "閘門打開\n疼痛訊號傳到大腦" : "觸覺纖維活躍：閘門關閉\n通過的疼痛訊號變少";
    }
    return '';
  },
});
