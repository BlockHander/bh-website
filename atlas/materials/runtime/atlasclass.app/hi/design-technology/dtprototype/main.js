// Chapter 2 of Design Technology: design process and prototyping, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stand': return `भुजा ${f(M.ARM.angle, 1)}° पर
${M.SIDE[1][0]} × ${M.WIDTH} mm आधार-क्षेत्र`;
      case 'fidelity': return `${["रेखाचित्र: कुछ मिनट", "गत्ते का नमूना: एक घंटा", "फ़ोम का मॉडल: एक दोपहर", "3D प्रिंट: कई घंटे, और एक CAD मॉडल"][M.cycle(s, 'fidelity', 4).k]}
निम्न → उच्च निष्ठा`;
      case 'looks': return `भुजा ${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}° पर
उपयोगकर्ता 60–70° पसंद करते हैं`;
      case 'fea': { const w = M.sweep(M.U(s, 'fea'), 0, 1); return `F = ${f(M.FEA.F * w, 1)} N
मूल पर σ ${f(M.FEA.sigma * w, 1)} MPa, सिरे पर ${f(M.FEA.defl * w, 2)} mm`; }
      case 'diamond': { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')), k = Math.min(3, Math.floor(x * 4)); return `${["खोज", "परिभाषा", "विकास", "प्रदान"][k]}\n${k % 2 ? 'converging' : 'diverging'}`; }
      case 'spec': { const t = M.phoneT(M.U(s, 'spec')); return `फ़ोन ${f(t, 1)} mm मोटा
${t <= M.MAXT ? 'fits' : `नहीं बैठता: सीमा ${f(M.MAXT, 1)} mm`}`; }
      case 'matrix': return M.CONCEPTS.map(([n], j) => `${n} ${M.TOTALS[j]}`).join('   ') + `
${M.MAXTOTAL} में से`;
      case 'ortho': return "सामने का दृश्य, योजना, सिरे का दृश्य\nप्रथम-कोण प्रक्षेपण";
      case 'explode': return "2 किनारे की प्लेटें, 3 आड़ी पट्टियाँ\n4 पाए";
      case 'print': { const g = M.smooth(0.03, 0.85, M.U(s, 'print')); return `परत ${M.PRINT.layers} में से ${Math.min(M.PRINT.layers, Math.floor(g * M.PRINT.layers) + 1)}
${f(M.PRINT.time / 3600, 1)} h में से ${f(g * M.PRINT.time / 3600, 1)}`; }
      case 'laser': { const d = M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')); return `${r0(M.PERIM)} mm में से ${r0(d)} कटा
${M.LASER.speed} mm/s पर ${f(d / M.LASER.speed, 1)} s`; }
      case 'testing': return `सफलता ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%
माध्य ${f(M.MEANT, 1)} s`;
    }
    return '';
  },
});
