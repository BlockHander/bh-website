// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `確認中：${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `手順：${M.STEPS[p.at]}
メモ ${Math.min(p.notes, M.NOTES.length)} / ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `空きストレージ ${r0(M.AFTER_PCT)}%
手作業で確認済み` : `空きストレージ ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "AIの提案：" : "診断情報を読み取り中"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
${M.HIGH[0]}～${M.HIGH[1]}% を超えて高い`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `空きストレージ ${r0(m.free)}%
Wi-Fi ${m.d.toFixed(1)} m で ${m.bars} / 4 本`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "HomeNet に接続済み：確認済み" : j.wrong > 0.5 ? "パスワードが違います" : j.pick > 0.5 ? "パスワードを入力中" : "未接続"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `稼働中の機器 ${r0(n)} 台
あなたのノートパソコン ≈ ${r0(M.LINK / n)} Mbps（全体で ${M.LINK}）`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "データが持ち出された" : a.link > 0.5 ? "不正アクセス" : "機器は安全"}\n${a.spread > 0.99 ? "マルウェアが2台に拡散" : a.mal > 0.99 ? "マルウェアが動作中" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "対策あり\n脅威を阻止" : "対策なし\n脅威が機器に到達";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} 文字、長さ ${p.length}
最悪の場合 ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `無効な試行 ${l.tried} / ${M.LOCK.after}
${l.locked ? `${M.LOCK.minutes} 分間ロック` : "試行を受け付ける状態"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "それぞれ別のパスワード\n漏えいは1つのアカウントで止まる" : "どこも同じパスワード\n漏えいで3つとも開く";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `セキュリティモード：${M.MODES[k][0]}
傍受したデータ ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
