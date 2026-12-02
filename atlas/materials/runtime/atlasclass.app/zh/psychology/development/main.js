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
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `年龄 ${f0(a)}
阶段：${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `纵向：出生于 ${M.METH.born}
测试于 ${M.METH.tests.join(', ')}` : `横断：测试于 ${M.METH.year}
年龄 ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `第 ${f0(w)} 周：${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} 个月
已达成的窗口：${M.MOTOR.filter(x => x.from <= m).length} / ${M.MOTOR.length}`; }
      case 'brain': return `年龄 ${f0(M.brainAge(M.U(s, 'brain')))}
示意图，非实测`;
      case 'gender': return "生物因素 · 社会学习 · 性别图式\n→ 性别认同";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}，${p.to ? `${p.from}–${p.to}` : `${p.from}+`} 岁
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "两杯等量的水" : p.pour < 0.98 ? 'pouring' : `同样的水，高度是 ${M.CONS_RATIO}×`; }
      case 'zpd': return "独立完成 · 在帮助下完成（最近发展区）· 尚不能完成\n随着技能增长，脚手架逐渐撤去";
      case 'fluid': return `年龄 ${f0(M.fluidAge(M.U(s, 'fluid')))}
示意图，非实测`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "咕咕声、哭声" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "父母的工作（外系统）\n→ 家庭（微系统）→ 孩子";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "在铁丝母猴处进食" : p.fright > 0.3 ? "害怕时：紧抱绒布母猴" : "和绒布母猴在一起"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "增加（+）或撤除（−）一个刺激\n行为增多：强化 · 减少：惩罚";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} 秒 · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
累积反应数（示意）`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "孩子模仿示范者" : "孩子观察示范者";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `第 ${f0(d)} 天 · 错误数：每天强化组 ${M.latRewarded(d).toFixed(1)}，从不强化组 ${M.latNever(d).toFixed(1)}
从第 ${M.LAT.rewardDay} 天起 ${M.latDelayed(d).toFixed(1)}（示意）`; }
    }
    return '';
  },
});
