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
      case 'open': { const y = at(s, M.OPEN.years); return `tahun ${y.toFixed(0)}: disetor ${money(M.openIn(y))}
saldo ${money(M.openBal(y))}`; }
      case 'save': { const m = Math.min(M.PAY.months, Math.floor(at(s, M.PAY.months, 0.03, 0.85) + 1e-6)); return `${money(M.PAY.net)} gaji bersih − ${money(M.PAY.spend)} dibelanjakan = ${money(M.SAVE)} ditabung
setelah ${m} bulan: ${money(M.SAVE * m)}`; }
      case 'interest': { const y = at(s, M.SI.years); return `tahun ${y.toFixed(0)}
sederhana ${m2(M.simple(M.SI.P, M.SI.r, y))}   majemuk ${m2(M.fv(M.SI.P, M.SI.r, 1, y))}`; }
      case 'apy': { const y = at(s, 24); return `tahun ${y.toFixed(0)}: ${M.DBL.map(r => `${pc(r, 0)} → ${money(1000 * (1 + r) ** y)}`).join('   ')}
APR 6% bulanan = ${pc(M.APYS[2], 3)} APY`; }
      case 'incent': return `berkontribusi ${money(M.INC.contrib)}: gaji dibawa pulang −${money(M.INC_TAKE)}
tabungan +${money(M.INC_TOTAL)} (dana pendamping ${money(M.INC_MATCH)})`;
      case 'barrier': { const y = at(s, M.LIFE.years); return `tahun ${y.toFixed(0)}: penghasilan ${money(M.lifeInc(y))}
ditabung: ${money(M.lifeInc(y) - M.lifeA(y))} (mengikuti) atau ${money(M.lifeInc(y) - M.lifeB(y))} (ditahan)`; }
      case 'pestel': { const y = at(s, M.INF.years); return `tahun ${y.toFixed(0)}: saldo ${money(M.infNom(y))}
membeli ${money(M.infReal(y))} dalam dolar hari ini`; }
      case 'plan': { const m = Math.floor(at(s, M.GOAL.months) + 1e-6); return `bulan ${m}: ${money(M.goalBal(m), 2)} dari ${money(M.GOAL.amt)}
setoran ${m2(M.GOAL_DEP)} sebulan`; }
      case 'vehicles': return `bunga setahun dikurangi biaya
atas ${money(M.VEH_BIG)}: CD terbaik; atas ${money(M.VEH_SMALL)}: pasar uang rugi`;
      case 'access': { const p = M.SPOTS[M.turn(c, M.SPOTS.length).k]; return `${p.name}\n${p.ins ? "dijamin secara federal" : "tidak dijamin secara federal"}`; }
      case 'lend': return `${money(M.BANK.amt)} disetor di ${pc(M.BANK.dep, 0)}, dipinjamkan dengan bunga ${pc(M.BANK.loan, 0)}
bank membayar ${money(M.BANK_PAYS)}, memperoleh ${money(M.BANK_EARNS)}`;
      case 'secured': return `berjaminan: ${M.KINDS.filter(k => k[2]).map(k => pc(k[1], 1)).join(', ')}
tanpa jaminan: ${M.KINDS.filter(k => !k[2]).map(k => pc(k[1], 1)).join(', ')}`;
      case 'protect': return `APR ${pc(M.LOAN.apr, 2)}   biaya pembiayaan ${m2(M.LOAN_INT)}
jumlah yang dibiayai ${m2(M.LOAN.P)}   total ${m2(M.LOAN_TOTAL)}`;
      case 'credit': { const sc = 300 + 549 * M.grow(c, 0.04, 0.8); return `skor ${Math.round(sc)}: APR ${pc(M.rateAt(sc), 0)}
pinjaman gaji: APR ${pc(M.PAYDAY_APR, 0)}`; }
      case 'score': { const [n, w] = M.FICO[M.turn(c, M.FICO.length).k]; return `${n}: ${pc(w, 0)}
skor FICO, 300–850`; }
      case 'loan': { const r = M.LS.rows[Math.max(0, Math.ceil(at(s, M.LOAN.n)) - 1)]; return `bulan ${r.k}: ${m2(M.LOAN_PAY)} = bunga ${m2(r.int)} + pokok ${m2(r.prin)}
saldo ${m2(r.bal)}`; }
      case 'card': return `minimum: ${M.CARD_MIN.months} bulan, bunga ${m2(M.CARD_MIN.interest)}
${money(M.CARD.fixed)} sebulan: ${M.CARD_FIX.months} bulan, ${m2(M.CARD_FIX.interest)}`;
      case 'terms': return M.CAR_CASES.map(k => `${k.name}: ${m2(k.pay)} sebulan`).join('\n');
    }
    return '';
  },
});
