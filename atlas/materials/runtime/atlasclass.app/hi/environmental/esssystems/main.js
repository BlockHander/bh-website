// Chapter 10: systems and sustainability (IB ESS topic 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0, k = M.k;
startBook({
  no: 10, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'evs': { const p = M.evsAt(M.U(s, 'evs')); return `${M.bandAt(p)}\nclosest: ${M.nearestEvs(p).name.toLowerCase()}`; }
      case 'kinds': return M.KINDS.map(x => `${x.name.toLowerCase().padEnd(16)} ऊर्जा ${x.energy ? 'yes' : 'no '} · पदार्थ ${x.matter ? 'yes' : 'no'}`).join('\n');
      case 'flows': { const u = M.U(s, 'flows'), n = M.netAt(u); return `अंदर ${f(M.LAKE.river + M.rainAt(u), 1)} · बाहर ${M.LAKE.outputs} (हज़ार m³/दिन)
शुद्ध ${n > 0 ? '+' : ''}${f(n, 1)} · संचित ${k(M.storeAt(u))}`; }
      case 'feedback': { const n = M.loopAt(M.U(s, 'feedback')); return `पास ${n}
ऋणात्मक ${+(M.LOOP.d0 * M.LOOP.neg ** n).toFixed(2)} · धनात्मक ${+(M.LOOP.d0 * M.LOOP.pos ** n).toFixed(2)}`; }
      case 'tip': { const b = M.ballAt(M.U(s, 'tip')); return `भार ${r0(M.loadOf(b.p))}: ${b.turbid ? 'turbid' : 'clear'}
${r0(M.TIP.up)} पर पलटता है · ${r0(M.TIP.down)} पर वापस`; }
      case 'models': { const t = M.yearAt(M.U(s, 'models')), i = Math.floor(t + 1e-6); return `वर्ष ${f(t, 1)}: मॉडल ${r0(M.logistic(t))}
वर्ष ${i} की गिनती: ${M.COUNTS[i][1]}`; }
      case 'capital': { const t = M.forestYear(M.U(s, 'capital')); return `वर्ष ${f(t, 1)}
${M.FOREST.low}/वर्ष: ${k(M.stockAt(M.FOREST.low, t))} m³ · ${M.FOREST.high}/वर्ष: ${k(M.stockAt(M.FOREST.high, t))} m³`; }
      case 'pillars': { const i = M.sdgAt(M.U(s, 'pillars')); return `पर्यावरणीय स्तंभ ${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%
लक्ष्य ${i + 1}: ${M.SDGS[i]}`; }
      case 'footprint': return `पदचिह्न ${f(M.LAND.per, 1)} gha · जैव-क्षमता ${f(M.LAND.bio, 1)} gha
घाटा ${f(M.LAND.deficit, 1)} gha प्रति व्यक्ति · ${f(M.LAND.earths, 2)} पृथ्वियाँ`;
      case 'bounds': { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return `${n}
${v > 1 ? 'crossed' : "सीमा के भीतर"} · 9 में से ${M.CROSSED} पार`; }
      case 'doughnut': { const i = M.ringAt(M.U(s, 'doughnut')), soc = i < M.SOCIAL.length; return `${soc ? 'shortfall' : 'overshoot'}: ${soc ? M.SOCIAL[i] : M.ECOLOGICAL[i - M.SOCIAL.length]}`; }
    }
    return '';
  },
});
