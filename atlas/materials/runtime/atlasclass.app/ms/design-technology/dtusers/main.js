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
      case 'crowd': { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return `persentil ke-${p}: ${r0(M.pct(p, M.STAT))} mm
      ke-5–ke-95: ${r0(M.P5)}–${r0(M.P95)} mm`; }
      case 'measure': { const a = M.armAngle(M.U(s, 'measure')); return `lengan pada ${f(a * 180 / Math.PI, 0)}° daripada tergantung
      genggaman ${r0(M.gripAt(a))} mm di atas lantai`; }
      case 'curve': { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, M.STAT); return `persentil ke-${f(p, 0)}: ${r0(x)} mm
      z = (${r0(x)} − ${M.STAT.mu})/${M.STAT.sd} = ${f((x - M.STAT.mu) / M.STAT.sd, 2)}`; }
      case 'seat': { const p = M.seatP(M.U(s, 'seat')), x = M.pct(p, M.POP); return `persentil ke-${f(p, 0)}: popliteal ${r0(x)} mm
      tempat duduk ${r0(x + M.SHOE)} mm dengan kasut`; }
      case 'posture': { const w = M.sweep(M.U(s, 'posture'), 0, 1), [a, b] = M.SCREENS, g = M.gaze({ c: a.c + (b.c - a.c) * w, d: a.d + (b.d - a.d) * w }); return `pandangan ${f(g, 1)}° di bawah mengufuk
      leher tunduk ${f(M.bow(g), 1)}°: ${f(M.neckMoment(M.bow(g)), 2)} N m`; }
      case 'mapping': { const u = M.U(s, 'mapping'); return u < 0.46 || u > 0.96 ? "tombol dalam satu baris:\n      yang mana belakang, yang mana depan?" : "tombol dipetakan kepada penunu:\n      tiada label diperlukan"; }
      case 'survey': { const n = M.arrived(M.U(s, 'survey')), c = M.countsAt(n), m = n ? c.reduce((a, x, i) => a + x * (i + 1), 0) / n : 0; return `${n} daripada ${M.N} menjawab
      min ${n ? f(m, 2) : '–'}`; }
      case 'empathy': return `persona: ${M.PERSONA.name}, ${M.PERSONA.age}
      matlamat: ${M.PERSONA.goal}`;
      case 'ucd': { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return `iteration ${k + 1}\n${M.UCD[Math.min(3, Math.floor(u * 4))][0].toLowerCase()}`; }
      case 'ramp': return `1 : ${M.RAMP.slope} = ${f(M.RAMP.angle, 2)}°
      larian ${M.RAMP.run} mm bagi kenaikan ${M.RAMP.rise} mm`;
      case 'pleasure': { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return `${p[0]}-pleasure: ${p[1]}\n${p[2]}`; }
    }
    return '';
  },
});
