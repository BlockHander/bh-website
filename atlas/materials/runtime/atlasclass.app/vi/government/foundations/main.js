// Chapter 1: foundations of American democracy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "Quốc hội" : c.from === 'pres' ? 'president' : c.from === 'court' ? "Tòa án" : c.from === 'house' ? "Hạ viện" : "Thượng viện"} → ${c.to === 'congress' ? "Quốc hội" : c.to === 'pres' ? 'president' : "Tòa án"}
cần ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "ảnh hưởng → chính sách\ntừ mọi người · từ các nhóm · từ một số ít";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} người, ${sz.filter(n => n > 0).length} phe phái
phe phái đó: ${M.FAC.large[0]} người, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", đa số" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `tu chính án: ${M.artYes(u)} trên ${M.artVoted(u)} người bỏ phiếu đồng ý
cần tất cả ${M.ART.need}`; }
      case 'compromise': return `Hạ viện ${M.HOUSE0} ghế, theo dân số
Thượng viện ${M.SENATE0} ghế, mỗi bang hai ghế`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} trên 13 bang đã phê chuẩn${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "trên thực tế có hiệu lực giữa họ" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `được đề xuất: ⅔ của cả hai viện
được phê chuẩn bởi ${a.states} trên ${M.NEED_STATES} bang cần thiết (¾ của ${M.AMEND.states})`; }
      case 'levels': return `độc quyền ${M.POWERS.exclusive.length} · đồng thời ${M.POWERS.concurrent.length} · bảo lưu ${M.POWERS.reserved.length}
(các ví dụ, không phải danh sách đầy đủ)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
ngân hàng được giữ nguyên; thuế của bang bị bác bỏ`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "bị tuyên bố vô hiệu"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "chủ nghĩa liên bang kép: bánh nhiều lớp" : "chủ nghĩa liên bang hợp tác: bánh vân đá";
    }
    return '';
  },
});
