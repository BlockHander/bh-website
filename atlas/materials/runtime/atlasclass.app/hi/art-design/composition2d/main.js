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
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `फ़ोकल बिंदु: ${f(p.at[0], 2)} आड़े, ${f(p.at[1], 2)} ऊपर
क्षितिज: ${f(M.horizonOf(p), 2)} ऊपर`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: चौड़ाई ÷ ऊँचाई = ${f(M.ratioOf(F), 3)}
वही क्षेत्रफल, ${M.FMT_AREA} इकाई²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `क्रॉप ${C.w} × ${C.h} (${f(C.w / C.h, 2)})
विषय ${pc(M.subjShare(C))} भरता है`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `वर्ग की भुजा ${f(q.s, 3)}
बचा हर आयत: ${f(M.PHI, 3)} से 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `छवि ${n} स्तंभ: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} इंच
स्तंभ ${M.COL} इंच · गटर ${M.PAGE.gut} इंच`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `बायाँ ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
दायाँ ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (काल्पनिक नियम)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `अंतराल ${f(g, 2)}: आकृतियाँ ${pc(M.posShare(g))}, अवकाश ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `संकेत: ${l.length ? l.join(', ') : 'none'}
सबसे दूर की आकृति सबसे पास वाली का ${f(M.scaleOf(M.DEPTH.n - 1), 2)} आकार`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `डिब्बा आँख के स्तर से ${o.top ? 'below' : o.bottom ? 'above' : 'on'}, लोप-बिंदु के ${c.x < 0 ? 'left' : 'right'}
पिछला फलक × ${M.ONE.k} लोप-बिंदु की ओर`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `अग्र किनारा आँख के स्तर से ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'}
लोप-बिंदु ${2 * M.TWO.vp} इकाई दूर`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `झुका हुआ ${Math.round(t)}°: cos θ = ${f(M.shortOf(t), 2)}
${M.CARD.h} इकाइयों में से ${f(M.CARD.h * M.shortOf(t), 2)} खींचा गया`; }
      case 'view': { const v = M.viewAt(s); return `आँख ज़मीन से ${f(v.eye, 1)} मी ऊपर
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `थंबनेल ${k + 1} / ${M.THUMBS.length}
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
