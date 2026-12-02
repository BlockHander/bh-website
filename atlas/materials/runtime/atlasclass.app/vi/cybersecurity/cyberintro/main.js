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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `hướng ${k + 1} trên ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `kênh: ${M.CHANNELS[k][1]}
muốn: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `dấu hiệu ${M.CUES.indexOf(c) + 1} trên ${M.CUES.length}: ${c.kind}
dòng ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `tác động ${k + 1} trên ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `đã đọc ${n} trên ${M.LOG.length} mục
thất bại từ ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `từ điển: ${M.DICT.length} ứng viên
${d.open ? `khớp ở lần đoán ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `lần đoán ${d.guess + 1}: ${M.DICT[d.guess]}` : "đang dựng từ điển"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: mật khẩu ${m.ok1 > 0.5 ? '✓' : '…'}
mã ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "kĩ năng cao: một lỗ hổng zero day" : "kĩ năng thấp: một lỗ hổng đã biết"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `đã kết nối: “${M.SSID.twin}”
định kết nối: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `thiết bị gây nhiễu ${j.jam > 0.5 ? "bật: tấn công từ chối dịch vụ" : 'off'}
beacon ${M.heard(p) ? 'heard' : "không nghe thấy"}`; }
      case 'vpn': return `được mã hóa: laptop của bạn tới ${M.VPN_HOPS[M.VPN_AT][1]}
đọc được: ${M.VPN_HOPS[M.VPN_AT][1]} trên`;
      case 'clone': return `mẫu giọng nói ${M.VOICE_S} giây
bước ${M.cloneAt(u(s, 'clone')).k + 1} trên 3`;
      case 'llm': return `bước ${M.llmAt(u(s, 'llm')).k + 1} / ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `đề xuất ${r.k + 1} trên ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "đang được rà soát"}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} sự kiện mỗi ngày
${M.FLAGGED.toLocaleString('en-US')} được đánh dấu là cảnh báo`;
    }
    return '';
  },
});
