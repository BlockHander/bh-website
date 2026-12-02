// Chapter 1 of Design Technology: designing for people, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 8.5,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'crowd': { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return `第 ${p} 百分位：${r0(M.pct(p, M.STAT))} mm
第 5–95 百分位：${r0(M.P5)}–${r0(M.P95)} mm`; }
      case 'measure': { const a = M.armAngle(M.U(s, 'measure')); return `手臂與下垂方向成 ${f(a * 180 / Math.PI, 0)}°
握點離地 ${r0(M.gripAt(a))} mm`; }
      case 'curve': { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, M.STAT); return `第 ${f(p, 0)} 百分位：${r0(x)} mm
z = (${r0(x)} − ${M.STAT.mu})/${M.STAT.sd} = ${f((x - M.STAT.mu) / M.STAT.sd, 2)}`; }
      case 'seat': { const p = M.seatP(M.U(s, 'seat')), x = M.pct(p, M.POP); return `第 ${f(p, 0)} 百分位：膕窩高 ${r0(x)} mm
穿鞋時座高 ${r0(x + M.SHOE)} mm`; }
      case 'posture': { const w = M.sweep(M.U(s, 'posture'), 0, 1), [a, b] = M.SCREENS, g = M.gaze({ c: a.c + (b.c - a.c) * w, d: a.d + (b.d - a.d) * w }); return `視線低於水平 ${f(g, 1)}°
頸部低頭 ${f(M.bow(g), 1)}°:${f(M.neckMoment(M.bow(g)), 2)} N m`; }
      case 'mapping': { const u = M.U(s, 'mapping'); return u < 0.46 || u > 0.96 ? "旋鈕排成一排：\n哪個管後面，哪個管前面？" : "旋鈕與爐眼對應：\n不需要標籤"; }
      case 'survey': { const n = M.arrived(M.U(s, 'survey')), c = M.countsAt(n), m = n ? c.reduce((a, x, i) => a + x * (i + 1), 0) / n : 0; return `已回答 ${n} / ${M.N}
平均 ${n ? f(m, 2) : '–'}`; }
      case 'empathy': return `使用者角色：${M.PERSONA.name},${M.PERSONA.age}
目標：${M.PERSONA.goal}`;
      case 'ucd': { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return `iteration ${k + 1}\n${M.UCD[Math.min(3, Math.floor(u * 4))][0].toLowerCase()}`; }
      case 'ramp': return `1 : ${M.RAMP.slope} = ${f(M.RAMP.angle, 2)}°
水平 ${M.RAMP.run} mm，升高 ${M.RAMP.rise} mm`;
      case 'pleasure': { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return `${p[0]}-pleasure: ${p[1]}\n${p[2]}`; }
    }
    return '';
  },
});
