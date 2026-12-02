// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "ストレッサーの前"}
抵抗力 ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} 正常`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
人生の変化の単位(ホームズとレイ、${M.SRRS_N}件の出来事)`;
      case 'coping': { const u = M.U(s, 'coping'); return `苦痛 ピークの${Math.round(100 * M.distress(u))}%
${M.copeU(u).act > 0.5 ? "対処がうまくいっている" : "ストレッサーが到来する"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${M.N_STRENGTHS}の強みのうち${n}
${M.VIRTUES.length}の美徳(VIA、2004)`; }
      case 'bounce': return "逆境のあとの機能\nレジリエンス · 回復 · 成長(例示)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `ストレス ${f1(st)}   閾値 ${M.THRESH}
${M.DIATH.length}人中${M.crossed(st)}人が超過(仮想)`; }
      case 'synapse': return page.look.ssri ? "セロトニン:再取り込みが阻害される\nシナプスに長くとどまる" : "ドーパミン:放出され、結合し、再び取り込まれる\nドーパミン仮説";
      case 'mood': return `${M.MOOD.T}か月のうち${Math.floor(M.moodT(M.U(s, 'mood')))}か月目
例示的な経過`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `${Math.floor(t)}分目:回避 ${Math.round(M.escape(t))}、とどまる ${Math.round(M.expose(t))}
仮想の評定、0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name}パーソナリティ障害
${M.CLUSTERS[p.c].name}:${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
来談者中心療法(ロジャーズ)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → 非合理的な B → C" : "D:反論された → 合理的な B → 新しい C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `効果量 ${d.toFixed(2)}:未治療の${Math.round(100 * M.cdf(d))}%より良好
スミスとグラス ${M.SG.year}:${M.SG.d}、${M.SG_PCT}%`; }
    }
    return '';
  },
});
