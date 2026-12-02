// Chapter 6 of AP Business with Personal Finance: personal goals, budgeting, and investing (Unit 5), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = k => M.clk(s, k);
    switch (page.scene) {
      case 'taxes': { const t = M.TAXES[M.taxesAt(c('taxes')).k]; return `${t.name}: pada ${t.on}
${t.who}`; }
      case 'fica': return `karyawan ${pc(M.FICA_EMP, 2)} + pemberi kerja ${pc(M.FICA_EMP, 2)}
pekerja mandiri ${pc(M.FICA_SELF)}`;
      case 'brackets': { const x = M.brX(c('brackets')); return `penghasilan kena pajak ${usd0(x)}   pajak ${usd0(M.taxOn(x))}
marjinal ${pc(M.marginal(x), 0)}   rata-rata ${pc(M.avgRate(x))}`; }
      case 'credits': { const e = M.crAt(c('credits')); return e.half ? `kredit: pajak ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR_CRED * e.k)}
= ${usd0(M.taxOn(M.CR.x) - M.CR_CRED * e.k)}` : `deduksi: penghasilan kena pajak ${usd0(M.CR.x - M.CR.amt * e.d)}
pajak ${usd0(M.taxOn(M.CR.x - M.CR.amt * e.d))}`; }
      case 'stub': return `kotor ${usd(M.GROSS)} − sebelum pajak ${usd(M.VOLUNTARY)} − pajak ${usd(M.MANDATORY)}
bersih ${usd(M.NET)}`;
      case 'budget': return `bersih ${usd(M.MONTH_NET)} sebulan
kebutuhan ${usd0(M.NEEDS)}   keinginan ${usd0(M.WANTS)}   tabungan ${usd(M.SAVE)}`;
      case 'pool': { const p = M.poolAt(c('pool')), on = 1 - p.off; return `kumpulan ${usd0((M.POOL_IN * p.pay - M.POOL_OUT * p.claim) * on)}
kerugian yang diharapkan ${usd0(M.EXP_LOSS)} per pengemudi; premi ${usd0(M.POOL.premium)}`; }
      case 'policies': { const p = M.POLICIES[M.polAt(c('policies')).k]; return `${p.name}: menanggung ${M.RISKS.filter((_, j) => p.covers[j]).map(r => r[0]).join(', ')}
${p.note}`; }
      case 'deduct': { const L = M.dedL(c('deduct')); return `tagihan ${usd0(L)}
deductible rendah ${usd0(M.planCost(M.PLANS[0], L))}   tinggi ${usd0(M.planCost(M.PLANS[1], L))}`; }
      case 'fraud': return `pinjam ${usd0(M.LOAN.amt)} selama ${M.LOAN.days} hari
biaya payday ${usd0(M.LOANS[2].fee)} = ${pc(M.PAYDAY_APR, 0)} setahun`;
      case 'house': { const r = M.mortRate(c('house')); return `${usd0(M.LOAN_AMT)} pada ${pc(r, 2)}
30 tahun ${usd0(M.payment(M.LOAN_AMT, r, 30))}   15 tahun ${usd0(M.payment(M.LOAN_AMT, r, 15))} per bulan`; }
      case 'retire': return `penghasilan ${usd0(M.RET_TOTAL)} sebulan
pengeluaran ${usd0(M.RET_NEED)}`;
      case 'assets': { const a = M.ASSETS[M.assetAt(c('assets')).k]; return `${a.name}: ${a.insured ? 'insured' : `risiko ±${a.risk} poin`}
imbal hasil yang diharapkan ${a.ret}% (ilustrasi)`; }
      case 'compound': { const a = M.cmpAge(c('compound')); return `age ${Math.floor(a)}\n${M.SAVERS.map(sv => `${sv.name} ${usd0(M.balance(sv, a))}`).join('   ')}`; }
      case 'drag': { const t = M.dragT(c('drag')); return `tahun ke-${t.toFixed(0)}: nominal ${usd0(M.growNom(t))}
setelah biaya ${usd0(M.growFee(t))}   riil ${usd0(M.growReal(t))}`; }
      case 'mix': { const t = M.mixT(c('mix')); return `tahun ke-${t.toFixed(1)}
saham ${usd0(M.valAt(0, t))}   obligasi ${usd0(M.valAt(1, t))}   campuran ${usd0(M.valAt(2, t))}`; }
    }
    return '';
  },
});
