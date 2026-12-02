// Chapter 2 of AP Business with Personal Finance: marketing (Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { usd, pct } = M;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'mix': { const m = M.MIX[M.mixNow(c).k]; return `${m.k} (${m.topic})\n${m.what}`; }
      case 'data': { const d = M.dataNow(c); return d.leak > 0.05 ? "vi phạm: hồ sơ rò rỉ khỏi kho\nrủi ro: gian lận và đánh cắp danh tính" : `thu thập từ: ${d.src.k}
${d.src.kind}`; }
      case 'seg': { const g = M.segNow(c); return g.pick > 0.5 ? `mục tiêu: ${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}
${M.SEGS[M.TARGET].n} trên ${M.SEG_N} người mua sắm` : `${M.SEG_N} shoppers\n${g.sort > 0.5 ? "phân loại theo tuổi và lý do đạp xe" : 'unsorted'}`; }
      case 'cac': { const t = M.ltvT(c); return `CAC ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}
năm ${t.toFixed(1)}: trung thành ${usd(Math.round(M.spendAt(t, M.LTV.loyal)))}, mua một lần ${usd(Math.round(M.spendAt(t, M.LTV.once)))}`; }
      case 'decide': { const d = M.decideNow(c), f = M.INFLUENCES[d.inf.k]; return `${d.half ? "một ly cà phê: theo thói quen" : "một ngôi nhà: theo lý trí"}\ninfluence: ${f.k}`; }
      case 'pattern': { const w = M.weekAt(c); return `tuần ${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}
mua: ${M.ROWS[M.stretch(w)]}`; }
      case 'cialdini': { const p = M.CIALDINI[M.cialNow(c).k]; return `${p.k}\n${p.tactic}`; }
      case 'dfv': { const t = M.dfvNow(c); return t.k < 3 ? `${M.DFV[t.k].k}\n${M.DFV[t.k].test}` : "đáng mong muốn, khả thi và bền vững\nđáng ra mắt"; }
      case 'research': { const m = M.METHODS[M.methNow(c).k]; return `${m.k}: ${m.data}
A/B: A ${pct(M.AB_RATE.A)}, B ${pct(M.AB_RATE.B)}`; }
      case 'bias': { const h = M.sampNow(c).half, v = h ? M.FAIR : M.SKEWED; return `mẫu ${h ? 'fair' : 'café'} trên ${M.SAMPLE}
${M.POP.map((p, i) => `${p.k} ${v[i]}`).join(', ')}`; }
      case 'viz': { const v = M.VIZ[M.vizNow(c).k]; return `${v.k}: ${v.shows}\n${v.what}`; }
      case 'dev': { const t = M.STAGES[M.devNow(c).k]; return `${t.k}\n${t.focus}`; }
      case 'plc': { const t = M.plcT(c), p = M.phaseAt(t); return `năm ${t.toFixed(1)}: ${Math.round(M.sales(t))} nghìn đơn vị
${p.k}: ${p.sales}`; }
      case 'price': { const t = M.STRATS[M.priceNow(c).k]; return `${t.k}: ${usd(t.price)}
lợi nhuận trên mỗi đơn vị ${usd(t.price - M.UNIT)}`; }
      case 'power': return `giá ${usd(M.POW.P0)} → ${usd(M.POW.P1)}
doanh thu ${usd(M.REV.before)} → ${usd(M.REV.elastic)} hoặc ${usd(M.REV.inelastic)}`;
      case 'place': return `trực tiếp: (${usd(M.DIRECT_KEEP)} − ${usd(M.MAKE)}) × ${M.DIRECT.units.toLocaleString('en-US')} = ${usd(M.DIRECT_PROFIT)}
gián tiếp: (${usd(M.CHAIN[0][1])} − ${usd(M.MAKE)}) × ${M.INDIRECT.units.toLocaleString('en-US')} = ${usd(M.INDIRECT_PROFIT)}`;
      case 'promo': { const t = M.TOOLS[M.toolNow(c).k]; return `${t.k}\n${t.when}`; }
    }
    return '';
  },
});
