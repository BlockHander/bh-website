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
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms：${mv(M.vAt(t))}
阈值 ${mv(M.AP.thresh)} · 静息 ${mv(M.AP.rest)}`; }
      case 'twins': return `共有基因：同卵 100%，异卵 50%，收养 0%
假设的相关系数`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `第 ${k - 1} 代：${M.SEL.row} 个中有 ${M.SELN[k - 1]} 个携带该性状（${pc(M.SELP[k - 1])}）
假设：携带者的后代数量是其他个体的两倍`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `每分钟 ${Math.round(M.hrAt(u))} 次
${M.hrPhase(u)}（假设）`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "激动剂：模拟 · 拮抗剂：阻断\n再摄取抑制剂：使其留在突触间隙";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
激素：缓慢、广泛、持久`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `胼胝体 ${p.cut ? 'cut' : 'intact'}
${p.cut ? `说不出来；左手能找到${M.WORD}` : `说出“${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
警觉度 ${pc(M.alertAt(h))} · 褪黑素 ${pc(M.melAt(h))}（示意）`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} 小时 ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} 分：${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `强度 ${x.toFixed(1)}：在 ${Math.round(M.detect(x))}% 的试次中被察觉
握持 ${Math.round(w)} g：察觉到 ${M.jnd(w).toFixed(1)} g 的变化`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
大脑读取三者的比值`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz 在从蜗顶到蜗底 ${pc(M.placeOf(f))} 处达到峰值
听觉范围 ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "闸门打开\n痛觉信号到达大脑" : "触觉纤维活跃：闸门关闭\n通过的痛觉信号减少";
    }
    return '';
  },
});
