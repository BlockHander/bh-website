// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `vượt quyền phủ quyết: Hạ viện ${h.yea} trên ${M.OVR.house} cần thiết   Thượng viện ${t.yea} trên ${M.OVR.senate} cần thiết
${t.done && t.yea < M.OVR.senate ? "quyền phủ quyết được giữ nguyên" : "đang điểm danh biểu quyết"}`
          : `Hạ viện ${h.yea}–${h.nay} (đa số ${M.majority(M.HOUSE.seats)})   Thượng viện ${t.yea}–${t.nay}
Thượng viện cần ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''} để chấm dứt tranh luận`;
      }
      case 'bill': return `Quốc hội khóa 118: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
thành luật: ${pc(M.lawShare)} số dự luật được đệ trình`;
      case 'budget': return `chi tiêu năm tài khóa 2024: $${M.OUTLAYS.total} nghìn tỉ
chi bắt buộc ${pc(M.share('mandatory'))} · chi tùy nghi ${pc(M.share('discretionary'))} · lãi suất ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
số cử tri mỗi ghế ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
phe đỏ ${M.seatsRed(p)} ghế, phe xanh ${5 - M.seatsRed(p)}, với 40% số phiếu thuộc phe đỏ`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} ngày để hành động, không tính Chủ nhật`; }
      case 'routes': return `hiệp ước: cần ${M.TREATY} trên 100 thượng nghị sĩ đồng ý
thỏa thuận hành pháp, sắc lệnh hành pháp: không cần biểu quyết`;
      case 'pulpit': return "going public: tổng thống hướng đến người dân\nngười dân tác động đến Quốc hội";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "trong khuôn khổ Hiến pháp" : "vượt ngoài Hiến pháp: vô hiệu"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} tòa án quận → ${M.COURTS.appeals} tòa phúc thẩm → 1 Tòa án Tối cao
${M.COURTS.cert} trên ${M.COURTS.justices} thẩm phán đồng ý thụ lý; đa số quyết định`;
      case 'tri': return "ủy ban · cơ quan · nhóm lợi ích\nmỗi bên cung cấp những gì các bên kia cần";
      case 'rules': return "đạo luật → dự thảo → quy tắc đề xuất → góp ý → quy tắc cuối cùng → tòa án\nLoper Bright (2024): tòa án quyết định ý nghĩa của đạo luật";
      case 'checks': return "Quốc hội · tổng thống · tòa án · bộ máy hành chính\nmỗi mũi tên là một cơ chế kiểm soát";
    }
    return '';
  },
});
