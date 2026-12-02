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
      case 'data': { const d = M.dataNow(c); return d.leak > 0.05 ? "外洩:紀錄從資料庫流出\n風險:詐騙與身分盜用" : `蒐集自:${d.src.k}
${d.src.kind}`; }
      case 'seg': { const g = M.segNow(c); return g.pick > 0.5 ? `目標:${M.SEG_AGE[0]},${M.SEG_RIDE[0]}
${M.SEG_N} 位購物者中的 ${M.SEGS[M.TARGET].n} 位` : `${M.SEG_N} shoppers\n${g.sort > 0.5 ? "依年齡與騎車原因分類" : 'unsorted'}`; }
      case 'cac': { const t = M.ltvT(c); return `CAC ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}
第 ${t.toFixed(1)} 年:忠誠 ${usd(Math.round(M.spendAt(t, M.LTV.loyal)))},一次性 ${usd(Math.round(M.spendAt(t, M.LTV.once)))}`; }
      case 'decide': { const d = M.decideNow(c), f = M.INFLUENCES[d.inf.k]; return `${d.half ? "一杯咖啡:習慣性" : "一棟房子:理性"}\ninfluence: ${f.k}`; }
      case 'pattern': { const w = M.weekAt(c); return `第 ${Math.min(M.WEEKS, Math.max(1, Math.round(w)))} 週
購買:${M.ROWS[M.stretch(w)]}`; }
      case 'cialdini': { const p = M.CIALDINI[M.cialNow(c).k]; return `${p.k}\n${p.tactic}`; }
      case 'dfv': { const t = M.dfvNow(c); return t.k < 3 ? `${M.DFV[t.k].k}\n${M.DFV[t.k].test}` : "可欲、可行且可存續\n值得推出"; }
      case 'research': { const m = M.METHODS[M.methNow(c).k]; return `${m.k}:${m.data}
A/B:A ${pct(M.AB_RATE.A)},B ${pct(M.AB_RATE.B)}`; }
      case 'bias': { const h = M.sampNow(c).half, v = h ? M.FAIR : M.SKEWED; return `${M.SAMPLE} 的 ${h ? 'fair' : 'café'} 樣本
${M.POP.map((p, i) => `${p.k} ${v[i]}`).join(', ')}`; }
      case 'viz': { const v = M.VIZ[M.vizNow(c).k]; return `${v.k}: ${v.shows}\n${v.what}`; }
      case 'dev': { const t = M.STAGES[M.devNow(c).k]; return `${t.k}\n${t.focus}`; }
      case 'plc': { const t = M.plcT(c), p = M.phaseAt(t); return `第 ${t.toFixed(1)} 年:${Math.round(M.sales(t))} 千個
${p.k}:${p.sales}`; }
      case 'price': { const t = M.STRATS[M.priceNow(c).k]; return `${t.k}:${usd(t.price)}
單位利潤 ${usd(t.price - M.UNIT)}`; }
      case 'power': return `價格 ${usd(M.POW.P0)} → ${usd(M.POW.P1)}
營收 ${usd(M.REV.before)} → ${usd(M.REV.elastic)} 或 ${usd(M.REV.inelastic)}`;
      case 'place': return `直接:(${usd(M.DIRECT_KEEP)} − ${usd(M.MAKE)}) × ${M.DIRECT.units.toLocaleString('en-US')} = ${usd(M.DIRECT_PROFIT)}
間接:(${usd(M.CHAIN[0][1])} − ${usd(M.MAKE)}) × ${M.INDIRECT.units.toLocaleString('en-US')} = ${usd(M.INDIRECT_PROFIT)}`;
      case 'promo': { const t = M.TOOLS[M.toolNow(c).k]; return `${t.k}\n${t.when}`; }
    }
    return '';
  },
});
