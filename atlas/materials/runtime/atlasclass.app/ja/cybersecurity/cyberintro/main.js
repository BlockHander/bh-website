// Chapter 1: introduction to security, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const u = (s, k) => M.U(s, k);
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10^${e}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 7.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `経路${M.AVENUES[k][2]}:${M.AVENUES.length}個中${k + 1}個目`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `チャネル:${M.CHANNELS[k][1]}
狙い:${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `手がかり${M.CUES.indexOf(c) + 1}/${M.CUES.length}:${c.kind}
行${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `影響${k + 1}/${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `読み取ったエントリ${n}/${M.LOG.length}
${M.ATTACK.ip}からの失敗:${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `辞書:${M.DICT.length}個の候補
${d.open ? `${M.HIT + 1}回目の推測で一致:${M.SECRET}` : d.guess >= 0 ? `${d.guess + 1}回目の推測:${M.DICT[d.guess]}` : "辞書を作成中"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}:パスワード${m.ok1 > 0.5 ? '✓' : '…'}
コード${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "技術力が高い:ゼロデイ" : "技術力が低い:既知の脆弱性"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `接続先:「${M.SSID.twin}」
本来:「${M.SSID.real}」`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `ジャマー${j.jam > 0.5 ? "オン:サービス拒否" : 'off'}
ビーコン${M.heard(p) ? 'heard' : "聞こえず"}`; }
      case 'vpn': return `暗号化:あなたのノートパソコンから${M.VPN_HOPS[M.VPN_AT][1]}まで
読める:${M.VPN_HOPS[M.VPN_AT][1]}がオン`;
      case 'clone': return `音声サンプル${M.VOICE_S}秒
ステップ3のうち${M.cloneAt(u(s, 'clone')).k + 1}`;
      case 'llm': return `${M.LLM_STEPS.length}のうち${M.llmAt(u(s, 'llm')).k + 1}番目`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `推奨${r.k + 1}/${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "レビュー中"}`; }
      case 'triage': return `1日${M.EVENTS.toLocaleString('en-US')}件のイベント
${M.FLAGGED.toLocaleString('en-US')}件がアラートとして検出`;
    }
    return '';
  },
});
