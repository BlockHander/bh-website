// Chapter 4: composition and space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, f = M.f;
const now = q => q.go > 0.5 ? q.next : q.k;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `titik fokus ${f(p.at[0], 2)} melintang, ${f(p.at[1], 2)} ke atas
ufuk ${f(M.horizonOf(p), 2)} ke atas`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: lebar ÷ tinggi = ${f(M.ratioOf(F), 3)}
luas sama, ${M.FMT_AREA} unit²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `pangkasan ${C.w} × ${C.h} (${f(C.w / C.h, 2)})
subjek memenuhi ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `sisi petak ${f(q.s, 3)}
setiap segi empat tepat yang tinggal: ${f(M.PHI, 3)} kepada 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `imej ${n} lajur: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in
lajur ${M.COL} in · alur ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `kiri ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
kanan ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (peraturan hipotesis)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `jurang ${f(g, 2)}: rupa ${pc(M.posShare(g))}, ruang ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `petunjuk: ${l.length ? l.join(', ') : 'none'}
rupa terjauh ${f(M.scaleOf(M.DEPTH.n - 1), 2)} saiz yang terdekat`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `kotak ${o.top ? 'below' : o.bottom ? 'above' : 'on'} aras mata, ${c.x < 0 ? 'left' : 'right'} titik lenyap
muka belakang × ${M.ONE.k} ke arah titik lenyap`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `tepi hadapan ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'} aras mata
titik lenyap berjarak ${2 * M.TWO.vp} unit`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `dicondongkan ${Math.round(t)}°: kos θ = ${f(M.shortOf(t), 2)}
dilukis ${f(M.CARD.h * M.shortOf(t), 2)} daripada ${M.CARD.h} unit`; }
      case 'view': { const v = M.viewAt(s); return `mata ${f(v.eye, 1)} m di atas tanah
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `lakaran kecil ${k + 1} daripada ${M.THUMBS.length}
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
