// Chapter 4 of AP Business with Personal Finance: business finance and accounting (Unit 3, Part 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'cover': return `${M.NAME}, Ano 2 (hipotético)
lucro líquido ${$(M.Y2.net)}   variação do caixa ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `ativos ${$(A)}
= passivos ${$(L)} + patrimônio líquido ${$(E)}`; }
      case 'depts': return "a contabilidade registra e relata\nas finanças analisam e recomendam";
      case 'startup': return `único ${$(M.ONE_TIME)} + inicial ${$(M.INITIAL)}
custos iniciais ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} canecas: fixos ${$(M.FIXED)} + variáveis ${$(q * M.VC)}
custos totais ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} canecas: receita ${$(M.tr(q))}, custos ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   equilíbrio ${M.BE} canecas`; }
      case 'capital': return `necessário ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} captados`;
      case 'returns': { const m = M.monthAt(c); return `mês ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}
retorno (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${$(M.INVESTOR)} por ${pc(M.STAKE, 0)}
avaliação ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `Ano ${M.yearNow(c).k + 1}: receita ${$(y.rev)}
lucro líquido ${$(y.net)} (${pc(y.npm)} da receita)`; }
      case 'margins': return `bruta ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   operacional ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
líquida ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `Ano 3 projetado: receita ${$(M.Y3.rev)}
lucro líquido ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `ativos ${$(b.A)}
= passivos ${$(b.L)} + patrimônio líquido ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
capital de giro ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `ativos ${$(M.HH.A)} − passivos ${$(M.HH.L)}
patrimônio líquido ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `lucro líquido ${$(M.Y2.net)}
variação do caixa ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `lucro líquido verdadeiro ${$(M.Y2.net)}
declarado ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
