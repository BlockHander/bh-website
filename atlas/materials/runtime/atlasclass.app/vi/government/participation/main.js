// Chapter 5: political participation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${v.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `đại cử tri: R ${t.R}   D ${t.D}   trên ${M.EV_TOTAL}
${M.EV_WIN} để thắng${t.R >= M.EV_WIN ? "   đã đạt đa số" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `bỏ phiếu ${m.k}
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `đã đi bầu năm 2024: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
tất cả công dân ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
trung bình ${pc(M.VEP_PRES)} và ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
lên: yêu cầu và phiếu bầu   xuống: thông tin`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: hệ thống ${e.sys} đảng
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   độc lập ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `phiếu bầu: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
ghế theo khu vực ${M.SMD_SEATS.join('–')}   theo tỉ lệ ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `mạng lưới vấn đề: ${M.NET.length} loại chủ thể
mở, thay đổi, thường chia rẽ` : "tam giác sắt\nủy ban · cơ quan · nhóm lợi ích";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} tái đắc cử
trung bình ${pc(M.INC_AVG)}`; }
      case 'money': return `cho một ứng cử viên ≤ $${M.LIM.toCand.toLocaleString('en-US')} mỗi cuộc bầu cử
cho một super PAC: không giới hạn`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} sự kiện → ${M.MEDIA.through} bài đưa tin
thiết lập chương trình nghị sự` : "nhiều nguồn, khán giả tự chọn\nbuồng vang";
    }
    return '';
  },
});
