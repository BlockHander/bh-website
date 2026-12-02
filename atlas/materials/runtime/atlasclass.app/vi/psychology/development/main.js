// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `tuổi ${f0(a)}
giai đoạn: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `nghiên cứu dọc: sinh năm ${M.METH.born}
kiểm tra năm ${M.METH.tests.join(', ')}` : `nghiên cứu cắt ngang: kiểm tra năm ${M.METH.year}
các độ tuổi ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `tuần ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} tháng
số mốc đã đạt: ${M.MOTOR.filter(x => x.from <= m).length} trên ${M.MOTOR.length}`; }
      case 'brain': return `tuổi ${f0(M.brainAge(M.U(s, 'brain')))}
minh họa sơ đồ, không phải số đo`;
      case 'gender': return "sinh học · học tập xã hội · lược đồ giới\n→ bản dạng giới";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} tuổi
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "hai cốc nước bằng nhau" : p.pour < 0.98 ? 'pouring' : `cùng lượng nước, cao gấp ${M.CONS_RATIO}×`; }
      case 'zpd': return "một mình · có người giúp (ZPD) · chưa làm được\ngiàn giáo hạ dần khi kỹ năng tăng";
      case 'fluid': return `tuổi ${f0(M.fluidAge(M.U(s, 'fluid')))}
minh họa sơ đồ, không phải số đo`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "ê a, khóc" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "công việc của cha mẹ (hệ ngoại vi)\n→ gia đình (hệ vi mô) → đứa trẻ";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "bú ở con mẹ dây thép" : p.fright > 0.3 ? "sợ hãi: bám vào con mẹ bằng vải" : "bên con mẹ bằng vải"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "thêm (+) hoặc bỏ (−) một kích thích\nhành vi tăng: củng cố · giảm: trừng phạt";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} giây · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
số phản ứng tích lũy (minh họa)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "đứa trẻ bắt chước người mẫu" : "đứa trẻ quan sát người mẫu";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `ngày ${f0(d)} · số lỗi: mỗi ngày ${M.latRewarded(d).toFixed(1)}, không bao giờ ${M.latNever(d).toFixed(1)}
từ ngày ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (minh họa)`; }
    }
    return '';
  },
});
