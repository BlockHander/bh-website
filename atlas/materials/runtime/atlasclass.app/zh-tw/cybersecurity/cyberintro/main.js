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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `第 ${k + 1} / ${M.AVENUES.length} 條途徑
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `管道：${M.CHANNELS[k][1]}
目的：${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `線索 ${M.CUES.indexOf(c) + 1} / ${M.CUES.length}：${c.kind}
行 ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `影響 ${k + 1} / ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `已讀取項目 ${n} / ${M.LOG.length}
來自 ${M.ATTACK.ip} 的失敗：${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `字典：${M.DICT.length} 個候選密碼
${d.open ? `第 ${M.HIT + 1} 次猜測命中：${M.SECRET}` : d.guess >= 0 ? `第 ${d.guess + 1} 次猜測：${M.DICT[d.guess]}` : "建立字典中"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}：密碼 ${m.ok1 > 0.5 ? '✓' : '…'}
驗證碼 ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "高技能：零時差漏洞" : "低技能：已知漏洞"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `已加入：「${M.SSID.twin}」
原本要連：「${M.SSID.real}」`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `干擾器 ${j.jam > 0.5 ? "開啟：阻斷服務" : 'off'}
信標 ${M.heard(p) ? 'heard' : "未聽到"}`; }
      case 'vpn': return `已加密：你的筆電到${M.VPN_HOPS[M.VPN_AT][1]}
可讀取：從${M.VPN_HOPS[M.VPN_AT][1]}起`;
      case 'clone': return `語音樣本 ${M.VOICE_S} 秒
第 ${M.cloneAt(u(s, 'clone')).k + 1} 步，共 3 步`;
      case 'llm': return `第 ${M.llmAt(u(s, 'llm')).k + 1} 步，共 ${M.LLM_STEPS.length} 步`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `建議 ${r.k + 1} / ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "審查中"}`; }
      case 'triage': return `每日 ${M.EVENTS.toLocaleString('en-US')} 筆事件
${M.FLAGGED.toLocaleString('en-US')} 筆被標記為警報`;
    }
    return '';
  },
});
