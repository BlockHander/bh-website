// Chapter 3: personal saving and borrowing (Unit 3, Part 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { money, pc } = M, m2 = v => money(v, 2);
const at = (s, n, a = 0.04, b = 0.8) => n * M.grow(M.clk(s), a, b);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'open': { const y = at(s, M.OPEN.years); return `tahun ${y.toFixed(0)}: didepositkan ${money(M.openIn(y))}
baki ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} gaji bersih − ${money(M.PAY.spend)} dibelanjakan = ${money(M.SAVE)} disimpan
selepas ${m} bulan: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `tahun ${y.toFixed(0)}
mudah ${m2(M.simple(M.SI.P, M.SI.r, y))}   kompaun ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
APR 6% bulanan = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `mencarum ${money(M.INC.contrib)}: gaji bawa pulang −${money(M.INC_TAKE)}
simpanan +${money(M.INC_TOTAL)} (padanan ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `tahun ${y.toFixed(0)}: pendapatan ${money(M.lifeInc(y))}
disimpan: ${money(M.lifeInc(y) - M.lifeA(y))} (seiring) atau ${money(M.lifeInc(y) - M.lifeB(y))} (ditahan)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `tahun ${y.toFixed(0)}: baki ${money(M.infNom(y))}
membeli ${money(M.infReal(y))} dalam dolar hari ini`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `bulan ${m}: ${money(M.goalBal(m), 2)} daripada ${money(M.GOAL.amt)}
deposit ${m2(M.GOAL_DEP)} sebulan`; }
      case 'vehicles': return `faedah setahun tolak yuran
atas ${money(M.VEH_BIG)}: CD terbaik; atas ${money(M.VEH_SMALL)}: pasaran wang rugi`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "diinsuranskan secara persekutuan" : "tidak diinsuranskan secara persekutuan"}`; }
      case 'lend': return `${money(M.BANK.amt)} didepositkan pada ${pc(M.BANK.dep, 0)}, dipinjamkan pada ${pc(M.BANK.loan, 0)}
bank membayar ${money(M.BANK_PAYS)}, memperoleh ${money(M.BANK_EARNS)}`;
      case 'secured': return `bercagar: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
tidak bercagar: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   caj kewangan ${m2(M.LOAN_INT)}
jumlah dibiayai ${m2(M.LOAN.P)}   jumlah ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `skor ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
pinjaman hari gaji: APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
skor FICO, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `bulan ${r.k}: ${m2(M.LOAN_PAY)} = ${m2(r.int)} faedah + ${m2(r.prin)} prinsipal
baki ${m2(r.bal)}`; }
      case 'card': return `minimum: ${M.CARD_MIN.months} bulan, faedah ${m2(M.CARD_MIN.interest)}
${money(M.CARD.fixed)} sebulan: ${M.CARD_FIX.months} bulan, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} sebulan`).join('\n');
    }
    return '';
  },
});
