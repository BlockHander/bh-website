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
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `年齡 ${f0(a)}
階段：${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `縱貫：出生於 ${M.METH.born}
測試於 ${M.METH.tests.join(', ')}` : `橫斷：測試於 ${M.METH.year}
年齡 ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `第 ${f0(w)} 週：${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} 個月
已開啟的時間窗：${M.MOTOR.filter(x => x.from <= m).length} / ${M.MOTOR.length}`; }
      case 'brain': return `年齡 ${f0(M.brainAge(M.U(s, 'brain')))}
示意圖，非實測`;
      case 'gender': return "生物 · 社會學習 · 性別基模\n→ 性別認同";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}，${p.to ? `${p.from}–${p.to}` : `${p.from}+`} 歲
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "兩杯等量的水" : p.pour < 0.98 ? 'pouring' : `同樣的水，高度為 ${M.CONS_RATIO} 倍`; }
      case 'zpd': return "獨立完成 · 有人協助（ZPD）· 尚未能做\n隨著技能成長，鷹架逐步撤除";
      case 'fluid': return `年齡 ${f0(M.fluidAge(M.U(s, 'fluid')))}
示意圖，非實測`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "咕咕聲、哭聲" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "父母的工作（外系統）\n→ 家庭（微系統）→ 孩子";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "在鐵絲媽媽處進食" : p.fright > 0.3 ? "受到驚嚇：緊抱著絨布媽媽" : "與絨布媽媽在一起"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "給予（+）或移除（−）刺激\n行為增加：增強 · 行為減少：懲罰";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} 秒 · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
累積反應次數（示意）`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "孩子模仿模範" : "孩子觀察模範";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `第 ${f0(d)} 天 · 錯誤次數：每天 ${M.latRewarded(d).toFixed(1)}、從不 ${M.latNever(d).toFixed(1)}
從第 ${M.LAT.rewardDay} 天起 ${M.latDelayed(d).toFixed(1)}（示意）`; }
    }
    return '';
  },
});
