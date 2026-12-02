// Chapter 2: compound structure and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'types': { const B = M.typesNow(t); return `${B.a}–${B.b}   ΔEN = ${f(M.dEN(B.a, B.b))}
${B.kind}`; }
      case 'pe': { const r = M.peR(t); return `r ${r.toFixed(0)} pm   E ${f(M.EH2(r), 0)} kJ/mol
lực tổng hợp: ${Math.abs(r - M.H2.re) < 3 ? 'balanced' : r > M.H2.re ? 'attraction' : 'repulsion'}`; }
      case 'ionic': { const h = M.shearAt(t); return `Na–Cl ${M.NACL_D} pm   mỗi ion có 6 ion lân cận
trượt ${h.s.toFixed(2)} ion${h.s > 0.95 ? ": các điện tích cùng dấu đối mặt nhau" : ''}`; }
      case 'metal': return `các hàng bị đẩy ${M.slideAt(t).toFixed(2)} nguyên tử
đồng, đồng thau trượt được · thép bị kẹt ở ${M.slideAt(t, 0.16).toFixed(2)}`;
      case 'lewis': { const { i, u } = M.lewisAt(t); return u > 0.05 ? '' : `bước ${i + 1} trên ${M.LEWIS.steps}
electron hóa trị ${M.CO2_E}`; }
      case 'res': { const k = [0, 1, 2].map(b => (1 + M.piWeight(t, b)).toFixed(2)); return `bậc liên kết N–O ${k.join(' · ')}
điện tích hình thức của N +1`; }
      case 'vsepr': { const S = M.vseprNow(t); return `${M.plain(S.f)}   ${S.n} vùng: ${S.n - S.lone.length} liên kết, ${S.lone.length} cặp tự do
${S.shape} · ${S.angle}${S.hyb ? ' · ' + S.hyb : ''}`; }
      case 'polar': return `H₂O nghiêng ${(M.waterTilt(t) * 180 / Math.PI).toFixed(0)}° so với điện trường
CO₂ không có moment lưỡng cực tổng: quay tự do`;
      case 'sigma': { const tw = M.etheneTwist(t); return `ethane xoay ${((M.ethaneTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
ethene xoắn ${(tw * 180 / Math.PI).toFixed(0)}°  xen phủ π ${Math.cos(tw).toFixed(2)}`; }
    }
    return '';
  },
});
