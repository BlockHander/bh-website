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
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
閾値 ${mv(M.AP.thresh)} · 静止 ${mv(M.AP.rest)}`; }
      case 'twins': return `共有する遺伝子: 一卵性100%、二卵性50%、養子0%
仮想の相関`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `第${k - 1}世代: ${M.SEL.row}のうち${M.SELN[k - 1]}が形質をもつ(${pc(M.SELP[k - 1])})
仮想: 保因者は2倍の子を残す`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `1分間に${Math.round(M.hrAt(u))}拍
${M.hrPhase(u)}(仮想)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "アゴニスト: まねる · アンタゴニスト: ふさぐ\n再取り込み阻害薬: ギャップにとどめる";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
ホルモン: ゆっくり、広範囲に、長く続く`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `脳梁 ${p.cut ? 'cut' : 'intact'}
${p.cut ? `何も言えない。左手が${M.WORD}を見つける` : `「${M.WORD}」と言う`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
覚醒度 ${pc(M.alertAt(h))} · メラトニン ${pc(M.melAt(h))}(例示)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)}時間${String(Math.floor((h % 1) * 60)).padStart(2, '0')}分: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `強度 ${x.toFixed(1)}: 試行の${Math.round(M.detect(x))}%で検出
${Math.round(w)} gを持つとき: ${M.jnd(w).toFixed(1)} gの変化に気づく`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
脳は3種類の比を読み取る`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hzは頂点から底部への${pc(M.placeOf(f))}の位置でピーク
可聴域 ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "門が開いている\n痛みの信号が脳に届く" : "触覚線維が活動中: 門が閉じる\n通り抜ける痛みの信号が減る";
    }
    return '';
  },
});
