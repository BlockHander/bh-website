// Chapter 4: securing devices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `đã gõ “${x.p}”
băm ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= đã lưu: mở khóa" : "≠ đã lưu: khóa") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} loại thiết bị máy tính
nhúng: chậm hơn, rẻ hơn, bộ nhớ tối thiểu`;
      case 'malware': { const c = t(s, 'malware'); return `sâu: ${M.infected(M.WORM_AT, c)} trên ${M.NPC} bị nhiễm, không cần nhấp
virus: ${M.infected(M.VIRUS_AT, c)} trên ${M.NPC}, chỉ ở nơi một tệp được mở`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `đang dò cổng ${M.PORTS[w.k][0]}` : w.run ? "autorun: mã độc đang chạy" : 'waiting'}
cổng mở: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `vào ${M.INPUTS5[k].length} ký tự, ra 64 chữ số hex
${M.DIFF5[k].length} chữ số khác với “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} trên ${M.WORDS6.length} từ, ${M.TOY_OUT} đầu ra
${n > M.FIRST6 ? `va chạm ở từ ${M.FIRST6 + 1}` : "chưa có va chạm"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: cả hai dùng “${M.PW7}”
giá trị băm đã lưu ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `trực tuyến: đã thử ${M.triedOnline(c)}${M.triedOnline(c) >= M.LOCK ? ", bị khóa" : ''}
ngoại tuyến: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `bị phá ở lần đoán ${M.HIT8 + 1}` : "đang băm các lần đoán"}`; }
      case 'spray': return `spraying: 1 mật khẩu, ${M.SPRAY.users.length} tài khoản
stuffing: ${M.STUFF.pairs.length} cặp mặc định, 1 bộ định tuyến`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "băm có salt"}: ${b && M.look10(b.h) ? `tìm thấy “${M.look10(b.h)}”` : "không có trong bảng"}
tìm thấy ${M.FOUND10.length} trên ${M.BREACH10.length} chưa salt`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `đã đưa ${(f.one > 0.5) + (f.two > 0.5)} trên 2 yếu tố
${f.open > 0.5 ? "MFA đạt: mở" : "cửa đóng"}`; }
      case 'settings': return `${M.LEN12} ký tự, toàn ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
chỉ chữ thường: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (ở 10^${Math.log10(M.RATE12)}/giây)`;
      case 'policy': return `chính sách ${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}
một biện pháp kiểm soát quản lý`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `đã quét ${Math.max(0, k)} trên ${M.FILES14.length}, cách ly ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} đã vá`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `quy tắc ${r + 1}: ${M.RULES15[r][0]}` : "kiểm tra các quy tắc theo thứ tự"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} chỉ báo
tìm thấy trong ${M.IOCS[k][2]}`; }
      case 'choose': return `công cụ cần: chữ ký ${M.TOOLS17.signature}, bất thường ${M.TOOLS17.anomaly}
còn dư: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `dòng ${n} trên ${M.LOG18.length}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
