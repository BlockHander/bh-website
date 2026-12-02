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
      case 'data': { const d = M.dataNow(c); return d.leak > 0.05 ? "情報漏えい：保管場所から流れ出る記録\nリスク：詐欺と個人情報の盗用" : `収集元：${d.src.k}
${d.src.kind}`; }
      case 'seg': { const g = M.segNow(c); return g.pick > 0.5 ? `ターゲット：${M.SEG_AGE[0]}、${M.SEG_RIDE[0]}
${M.SEG_N}人の買い物客のうち${M.SEGS[M.TARGET].n}人` : `${M.SEG_N} shoppers\n${g.sort > 0.5 ? "年齢と乗る理由で分類" : 'unsorted'}`; }
      case 'cac': { const t = M.ltvT(c); return `CAC ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}
${t.toFixed(1)}年目：ロイヤル${usd(Math.round(M.spendAt(t, M.LTV.loyal)))}、1回だけ${usd(Math.round(M.spendAt(t, M.LTV.once)))}`; }
      case 'decide': { const d = M.decideNow(c), f = M.INFLUENCES[d.inf.k]; return `${d.half ? "コーヒー：習慣的" : "家：合理的"}\ninfluence: ${f.k}`; }
      case 'pattern': { const w = M.weekAt(c); return `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}週目
購入：${M.ROWS[M.stretch(w)]}`; }
      case 'cialdini': { const p = M.CIALDINI[M.cialNow(c).k]; return `${p.k}\n${p.tactic}`; }
      case 'dfv': { const t = M.dfvNow(c); return t.k < 3 ? `${M.DFV[t.k].k}\n${M.DFV[t.k].test}` : "望ましい、実現可能、事業として成り立つ\n発売する価値あり"; }
      case 'research': { const m = M.METHODS[M.methNow(c).k]; return `${m.k}：${m.data}
A/B：A ${pct(M.AB_RATE.A)}、B ${pct(M.AB_RATE.B)}`; }
      case 'bias': { const h = M.sampNow(c).half, v = h ? M.FAIR : M.SKEWED; return `${M.SAMPLE}人の${h ? 'fair' : 'café'}標本
${M.POP.map((p, i) => `${p.k} ${v[i]}`).join(', ')}`; }
      case 'viz': { const v = M.VIZ[M.vizNow(c).k]; return `${v.k}: ${v.shows}\n${v.what}`; }
      case 'dev': { const t = M.STAGES[M.devNow(c).k]; return `${t.k}\n${t.focus}`; }
      case 'plc': { const t = M.plcT(c), p = M.phaseAt(t); return `${t.toFixed(1)}年目：${Math.round(M.sales(t))}千個
${p.k}：${p.sales}`; }
      case 'price': { const t = M.STRATS[M.priceNow(c).k]; return `${t.k}：${usd(t.price)}
単位あたりの利益${usd(t.price - M.UNIT)}`; }
      case 'power': return `価格${usd(M.POW.P0)} → ${usd(M.POW.P1)}
売上${usd(M.REV.before)} → ${usd(M.REV.elastic)}または${usd(M.REV.inelastic)}`;
      case 'place': return `直接：(${usd(M.DIRECT_KEEP)} − ${usd(M.MAKE)}) × ${M.DIRECT.units.toLocaleString('en-US')} = ${usd(M.DIRECT_PROFIT)}
間接：(${usd(M.CHAIN[0][1])} − ${usd(M.MAKE)}) × ${M.INDIRECT.units.toLocaleString('en-US')} = ${usd(M.INDIRECT_PROFIT)}`;
      case 'promo': { const t = M.TOOLS[M.toolNow(c).k]; return `${t.k}\n${t.when}`; }
    }
    return '';
  },
});
