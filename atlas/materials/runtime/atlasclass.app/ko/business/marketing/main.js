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
      case 'data': { const d = M.dataNow(c); return d.leak > 0.05 ? "유출: 저장소에서 새어 나가는 기록\n위험: 사기와 신원 도용" : `수집 출처: ${d.src.k}
${d.src.kind}`; }
      case 'seg': { const g = M.segNow(c); return g.pick > 0.5 ? `표적: ${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}
${M.SEG_N}명 중 ${M.SEGS[M.TARGET].n}명` : `${M.SEG_N} shoppers\n${g.sort > 0.5 ? "나이와 자전거를 타는 이유로 분류" : 'unsorted'}`; }
      case 'cac': { const t = M.ltvT(c); return `CAC ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}
${t.toFixed(1)}년차: 충성 ${usd(Math.round(M.spendAt(t, M.LTV.loyal)))}, 일회성 ${usd(Math.round(M.spendAt(t, M.LTV.once)))}`; }
      case 'decide': { const d = M.decideNow(c), f = M.INFLUENCES[d.inf.k]; return `${d.half ? "커피: 습관적" : "집: 합리적"}\ninfluence: ${f.k}`; }
      case 'pattern': { const w = M.weekAt(c); return `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}주차
구매: ${M.ROWS[M.stretch(w)]}`; }
      case 'cialdini': { const p = M.CIALDINI[M.cialNow(c).k]; return `${p.k}\n${p.tactic}`; }
      case 'dfv': { const t = M.dfvNow(c); return t.k < 3 ? `${M.DFV[t.k].k}\n${M.DFV[t.k].test}` : "바람직하고, 실현 가능하고, 사업성 있음\n출시할 가치 있음"; }
      case 'research': { const m = M.METHODS[M.methNow(c).k]; return `${m.k}: ${m.data}
A/B: A ${pct(M.AB_RATE.A)}, B ${pct(M.AB_RATE.B)}`; }
      case 'bias': { const h = M.sampNow(c).half, v = h ? M.FAIR : M.SKEWED; return `${M.SAMPLE}명 중 ${h ? 'fair' : 'café'} 표본
${M.POP.map((p, i) => `${p.k} ${v[i]}`).join(', ')}`; }
      case 'viz': { const v = M.VIZ[M.vizNow(c).k]; return `${v.k}: ${v.shows}\n${v.what}`; }
      case 'dev': { const t = M.STAGES[M.devNow(c).k]; return `${t.k}\n${t.focus}`; }
      case 'plc': { const t = M.plcT(c), p = M.phaseAt(t); return `${t.toFixed(1)}년차: ${Math.round(M.sales(t))}천 개
${p.k}: ${p.sales}`; }
      case 'price': { const t = M.STRATS[M.priceNow(c).k]; return `${t.k}: ${usd(t.price)}
단위당 이익 ${usd(t.price - M.UNIT)}`; }
      case 'power': return `가격 ${usd(M.POW.P0)} → ${usd(M.POW.P1)}
매출 ${usd(M.REV.before)} → ${usd(M.REV.elastic)} 또는 ${usd(M.REV.inelastic)}`;
      case 'place': return `직접: (${usd(M.DIRECT_KEEP)} − ${usd(M.MAKE)}) × ${M.DIRECT.units.toLocaleString('en-US')} = ${usd(M.DIRECT_PROFIT)}
간접: (${usd(M.CHAIN[0][1])} − ${usd(M.MAKE)}) × ${M.INDIRECT.units.toLocaleString('en-US')} = ${usd(M.INDIRECT_PROFIT)}`;
      case 'promo': { const t = M.TOOLS[M.toolNow(c).k]; return `${t.k}\n${t.when}`; }
    }
    return '';
  },
});
