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
      case 'crowd': { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return `${p}번째 백분위수: ${r0(M.pct(p, M.STAT))} mm
5번째–95번째: ${r0(M.P5)}–${r0(M.P95)} mm`; }
      case 'measure': { const a = M.armAngle(M.U(s, 'measure')); return `팔이 늘어뜨린 위치에서 ${f(a * 180 / Math.PI, 0)}°
손잡이가 바닥에서 ${r0(M.gripAt(a))} mm 위`; }
      case 'curve': { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, M.STAT); return `${f(p, 0)}번째 백분위수: ${r0(x)} mm
z = (${r0(x)} − ${M.STAT.mu})/${M.STAT.sd} = ${f((x - M.STAT.mu) / M.STAT.sd, 2)}`; }
      case 'seat': { const p = M.seatP(M.U(s, 'seat')), x = M.pct(p, M.POP); return `${f(p, 0)}번째 백분위수: 오금 높이 ${r0(x)} mm
신발을 신은 좌석 높이 ${r0(x + M.SHOE)} mm`; }
      case 'posture': { const w = M.sweep(M.U(s, 'posture'), 0, 1), [a, b] = M.SCREENS, g = M.gaze({ c: a.c + (b.c - a.c) * w, d: a.d + (b.d - a.d) * w }); return `시선이 수평선 아래 ${f(g, 1)}°
목을 ${f(M.bow(g), 1)}° 숙임: ${f(M.neckMoment(M.bow(g)), 2)} N m`; }
      case 'mapping': { const u = M.U(s, 'mapping'); return u < 0.46 || u > 0.96 ? "한 줄로 늘어선 손잡이:\n어느 것이 뒤, 어느 것이 앞일까?" : "화구에 대응하는 손잡이:\n라벨이 필요 없음"; }
      case 'survey': { const n = M.arrived(M.U(s, 'survey')), c = M.countsAt(n), m = n ? c.reduce((a, x, i) => a + x * (i + 1), 0) / n : 0; return `${M.N}명 중 ${n}명 응답
평균 ${n ? f(m, 2) : '–'}`; }
      case 'empathy': return `페르소나: ${M.PERSONA.name}, ${M.PERSONA.age}
목표: ${M.PERSONA.goal}`;
      case 'ucd': { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return `iteration ${k + 1}\n${M.UCD[Math.min(3, Math.floor(u * 4))][0].toLowerCase()}`; }
      case 'ramp': return `1 : ${M.RAMP.slope} = ${f(M.RAMP.angle, 2)}°
높이 ${M.RAMP.rise} mm를 오르는 데 수평 거리 ${M.RAMP.run} mm`;
      case 'pleasure': { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return `${p[0]}-pleasure: ${p[1]}\n${p[2]}`; }
    }
    return '';
  },
});
