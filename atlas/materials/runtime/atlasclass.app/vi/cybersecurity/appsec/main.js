// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 hàng" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `đầu vào “${q.input}”
${q.out > 0.5 ? `trả về ${rowsN(q.rows.length)} trên ${M.USERS.length}` : "đang chạy truy vấn"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam là ${f.admin ? "quản trị viên" : "người dùng thường"}
truy cập được: ${M.reach(f.admin).filter(Boolean).length} trên ${M.FILES.length} tệp`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "được lưu (Loại II)" : "phản chiếu (Loại I)"}
trình duyệt đã chạy script: ${x.run.filter(r => r > 0.5).length} trên ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `bộ đệm ${M.BUF.size} byte, đầu vào ${b.shown.length}
${b.shown.length > M.BUF.size ? `tràn: vượt quá cuối ${b.shown.length - M.BUF.size} byte` : "trong giới hạn"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `yêu cầu: ${v.bad ? M.REQ_BAD : M.REQ_OK}
trỏ tới ${v.path[v.path.length - 1]}`; }
      case 'cia': return "bảo mật · toàn vẹn · sẵn sàng\ncái giá của một cuộc tấn công dữ liệu";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\ndữ liệu phải ở dạng chưa mã hóa mới sử dụng được";
      case 'labels': return `${M.FIELDS.length} trường: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
mỗi trường thuộc một luật hoặc tiêu chuẩn riêng`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `bị từ chối bởi ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `chủ thể: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: khối ${M.AES.block} byte (${M.AES.block * 8} bit)
${M.AES.len} byte → ${M.AES.blocks} khối, đệm ${M.AES.pad}`;
      case 'pair': return "mã hóa: khóa công khai của bên nhận\ngiải mã: khóa riêng của bên nhận";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `khóa ${n} bit: ${M.keyspace(n)} khóa
trung bình đoán ${M.avgGuess(n)} lần`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
đã loại bỏ ${M.SAN_IN[k].length - M.SAN_OUT[k].length} ký tự`; }
      case 'honey': return `ghi nhận ${M.ACCESS.length} lượt truy cập
cảnh báo ở dòng ${M.ALERT_AT + 1}: honeypot`;
      case 'hash': return `đã ghi ${M.H_BEFORE.slice(0, 10)}…
hiện tại ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `đã kiểm tra ${n} trên ${M.LOG.length} dòng
đánh dấu ${M.LOG_TAGS.slice(0, n).filter(Boolean).length}`; }
    }
    return '';
  },
});
