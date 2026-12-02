// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `Tu chính án ${a[0]}: ${a[1].toLowerCase()}
phê chuẩn năm ${M.RATIFIED}`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines, ${M.TINKER.year}, ${M.TINKER.vote}
băng đeo tay ${M.TINKER.bands.length} trên ${M.TINKER.n}: không gây rối loạn đáng kể`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}: ${M.testName(v)}
bị trừng phạt: ${M.PEGS.filter(p => p.r < r).length} trên ${M.PEGS.length} loại lời nói`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["tờ Times đăng bài", "tòa án ra lệnh ngừng đăng", `Tối cao Pháp viện, ${M.PRESS.vote}: được tiếp tục xuất bản`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "trước Heller: chưa có phán quyết nào của Tối cao Pháp viện về quyền cá nhân"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}, ${k.year}
${k.t}: ${k.w} thắng thế`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   đã hợp nhất ${M.incCount(v)} trên ${M.INC.length} quyền được hiển thị
${l ? `mới nhất: ${l.right}, ${l.kase} (${l.year})` : "Tuyên ngôn Nhân quyền chỉ ràng buộc chính quyền quốc gia"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}: Tu chính án ${st.am}
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "trước Griswold: chưa có quyền riêng tư nào được công nhận"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson, ${M.BROWN.plessy}: “tách biệt nhưng bình đẳng”
cho phép trường học phân biệt chủng tộc` : `Brown v. Board of Education, ${M.BROWN.year}, ${M.BROWN.vote}
các trường học tách biệt vốn dĩ không bình đẳng`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `mới nhất: ${e.t}, ${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "khu vực bầu cử gọn" : "khu vực bầu cử được vẽ theo chủng tộc"}: ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)} màu xanh
toàn bang: ${pc(M.SH_ALL)} màu xanh (giả định)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
