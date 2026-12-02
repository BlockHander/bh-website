// Chapter 2: the principles of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), n0 = n => Math.round(n).toLocaleString('en-US');

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'compose': return M.composeU(M.U(s, 'compose')) > 0.5 ? `${M.COMPOSE.parts} रूप, सजाए हुए
पुनरावृत्ति · संतुलन · बल` : `${M.COMPOSE.parts} रूप, बिखरे हुए
अभी कोई सिद्धांत काम नहीं कर रहा`;
      case 'unity': return `${M.UNITY.n} units\n${M.unityStep(M.U(s, 'unity'))}`;
      case 'rhythm': { const R = M.RHYTHMS[M.rhythmAt(s).k]; return `${M.FINS} fins: ${R.name}\n${R.text}`; }
      case 'movement': return `वास्तविक: पंखुड़ी हर ${M.VANE_T} s में एक बार घूमती है
अप्रत्यक्ष: सर्पिल आँख को ऊपर ले जाता है`;
      case 'proportion': return `ऊँचाई : चौड़ाई = ${f2(M.propAt(s).r)} : 1`;
      case 'scale': { const k = M.scaleK(M.U(s, 'scale')), S = M.scaled(k); return `×${f1(k)}: ऊँचाई ${f2(S.h)} m · सतह ${f2(S.area)} m²
वज़न ${n0(S.kg)} kg (×${n0(k ** 3)})`; }
      case 'balance': { const B = M.BAL[M.balAt(s).k]; return `${B.name}\n${B.text}`; }
      case 'mobile': { const d = M.mobD(M.U(s, 'mobile')), l = M.torque(M.MOB.m1, M.MOB.d1), r = M.torque(M.MOB.m2, d); return `बायाँ ${M.MOB.m1} g × ${M.MOB.d1} cm = ${n0(l)} g·cm
दायाँ ${M.MOB.m2} g × ${f1(d)} cm = ${n0(r)} g·cm${Math.abs(r - l) < 5 ? ": बराबर" : ''}`; }
      case 'tip': { const L = M.armL(M.U(s, 'tip')), x = M.comX(L); return `भुजा ${f1(L)} cm · द्रव्यमान-केंद्र ${f1(x)} cm बाहर
आधार का किनारा ${M.TIP.edge} cm: ${x > M.TIP.edge ? 'tips' : 'stands'}`; }
      case 'emphasis': return M.emphStep(M.U(s, 'emphasis'));
      case 'connect': { const J = M.JOINS[M.joinAt(s).k]; return `${J.name}\n${J.text}`; }
      case 'juxta': { const P = M.PAIRS[M.juxAt(s).k]; return `${P.name}\n${P.text}`; }
      case 'hierarchy': return M.hierStep(M.U(s, 'hierarchy'));
      case 'summary': { const p = M.PRINCIPLES[M.sumAt(s).k]; return `${M.PRINCIPLES.length} में से ${M.sumAt(s).k + 1}: ${p.name}
${p.gloss}`; }
    }
    return '';
  },
});
