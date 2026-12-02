// Personal goals, budgeting, and investing: every number the pages quote and the figure draws. One hypothetical worker,
// Maya, runs through the chapter: her pay stub, her taxes, her budget, her insurance and her savings. Her numbers, the tax
// schedule, the insurance plans and every rate of return are made up to teach with, and the pages say so. The real figures
// (payroll tax rates, FDIC limit, capital gains rates) are cited where they are set. Each scene reads one clock (seconds)
// and loops on its own run; with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
// a turn of n equal parts of a run: which part (k) and how far into it (v)
export const turn = (c, run, n) => { const t = frac(c / run) * n, k = Math.floor(t); return { k, v: t - k }; };
// up at the start of a run's part, down at its end, so the next part starts from rest
export const env = v => smooth(0.04, 0.2, v) * (1 - smooth(0.84, 0.98, v));
export const STILL = { taxes: 2.4, fica: 11, brackets: 11, credits: 13, stub: 15, budget: 13, pool: 12, policies: 2.4, deduct: 6, fraud: 13, house: 5, retire: 12, assets: 2.4, compound: 22, drag: 22, mix: 18 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const sum = xs => xs.reduce((a, b) => a + b, 0);
export const r2 = x => Math.round(x * 100) / 100;                  // to the cent

// ---------- 5.1 the taxes an individual pays: one at a time ----------
// Property: assessed value × rate. Sales: price × rate. Both hypothetical; rates vary by state, county and city.
export const PROP = { value: 300000, rate: 0.012 };
export const PROP_TAX = PROP.value * PROP.rate;                      // $3,600 a year
export const SALES = { price: 80, rate: 0.07 };
export const SALES_TAX = r2(SALES.price * SALES.rate);              // $5.60
export const TAXES = [
  { k: 'income', name: "所得税", on: "賃金、給料、利息", who: "雇用主が源泉徴収し、毎年の申告で精算する" },
  { k: 'gains', name: "キャピタルゲイン税", on: "売却した資産の利益", who: "毎年の申告で納め、税率はたいてい所得より低い" },
  { k: 'payroll', name: "給与税", on: 'wages', who: "雇用主が源泉徴収し、雇用主が同額の半分を負担する" },
  { k: 'property', name: "固定資産税", on: "家、土地、車の価値", who: "郡や市から請求される" },
  { k: 'sales', name: "売上税", on: "買ったものの価格", who: "店が徴収し、州に納める" },
];
export const TAXES_RUN = 20;
export const taxesAt = c => turn(c, TAXES_RUN, TAXES.length);

// ---------- 5.1 payroll taxes: Social Security and Medicare (FICA) ----------
// Real rates (IRS Topic 751; SSA): Social Security 6.2% and Medicare 1.45% from the employee, the same again from the
// employer; the self-employed pay both halves, 12.4% + 2.9% = 15.3%. Social Security stops at a wage base ($184,500 in
// 2026, IRS Topic 751 / SSA); Medicare does not, and adds 0.9% on wages above $200,000 (single).
export const FICA = { ss: 0.062, med: 0.0145, base2026: 184500, addMed: 0.009, addAt: 200000 };
export const FICA_EMP = FICA.ss + FICA.med;                          // 7.65%
export const FICA_SELF = 2 * FICA_EMP;                               // 15.3%
// the three columns of the figure: [who, Social Security %, Medicare %]
export const FICA_COLS = [['employee', FICA.ss, FICA.med], ['employer', FICA.ss, FICA.med], ['self-employed', 2 * FICA.ss, 2 * FICA.med]];
export const FICA_RUN = 15;
// each column grows in turn, all three stand, then they sink together
export const ficaG = (c, i) => { const u = frac(c / FICA_RUN); return smooth(0.05 + i * 0.16, 0.18 + i * 0.16, u) * (1 - smooth(0.88, 0.98, u)); };

// ---------- 5.1 a progressive income tax: a simplified schedule ----------
// Hypothetical, rounded from the shape of the federal one (which has seven brackets, 10% to 37%, re-set every year).
export const BRACKETS = [[0, 0.10], [12000, 0.12], [48000, 0.22], [100000, 0.24]];   // [from, rate on income above it]
export const STD = 15000;                                            // the standard deduction, also hypothetical
export function taxOn(x) {                                           // tax on a taxable income x
  let t = 0;
  BRACKETS.forEach(([lo, r], i) => { const hi = i + 1 < BRACKETS.length ? BRACKETS[i + 1][0] : Infinity; if (x > lo) t += (Math.min(x, hi) - lo) * r; });
  return t;
}
export const marginal = x => BRACKETS.reduce((r, [lo, rate]) => x >= lo ? rate : r, BRACKETS[0][1]);
export const avgRate = x => x > 0 ? taxOn(x) / x : BRACKETS[0][1];
export const BR = { run: 18, lo: 4000, hi: 140000 };
export const brX = c => { const u = frac(c / BR.run); return BR.lo + (BR.hi - BR.lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)); };
export const BR_EG = [30000, 80000];                                 // two incomes the page works through

// ---------- 5.1 a deduction against a credit, both $2,000 ----------
export const CR = { x: 60000, amt: 2000, run: 16 };
export const CR_DED = taxOn(CR.x) - taxOn(CR.x - CR.amt);            // a deduction saves the marginal rate × $2,000
export const CR_CRED = CR.amt;                                       // a credit saves $2,000 itself
export function crAt(c) {
  const u = frac(c / CR.run);
  return { u, d: smooth(0.08, 0.3, u) * (1 - smooth(0.46, 0.52, u)), k: smooth(0.56, 0.78, u) * (1 - smooth(0.92, 0.98, u)), half: u < 0.52 ? 0 : 1 };
}

// ---------- 5.1 Maya's pay stub: biweekly, 26 paychecks a year ----------
export const PAY = { salary: 52000, periods: 26, k401: 0.05, health: 80, fedW: 150, state: 0.04 };
export const GROSS = PAY.salary / PAY.periods;                       // $2,000
export const K401 = r2(GROSS * PAY.k401);                            // $100, pretax for income tax (not for FICA)
export const HEALTH = PAY.health;                                    // $80, pretax for income tax and FICA (a cafeteria plan)
export const TAXABLE = GROSS - K401 - HEALTH;                        // $1,820: wages subject to income tax
export const FICA_W = GROSS - HEALTH;                                // $1,920: wages subject to Social Security and Medicare
export const SS = r2(FICA_W * FICA.ss), MED = r2(FICA_W * FICA.med); // $119.04, $27.84
export const STATE = r2(TAXABLE * PAY.state);                        // $72.80, a hypothetical flat 4% state tax
export const FEDW = PAY.fedW;                                        // federal income tax withheld, set by her W-4
export const NET = r2(GROSS - K401 - HEALTH - FEDW - STATE - SS - MED);   // $1,450.32
// the stub's lines in order: [name, amount, kind] (kind: pretax voluntary, tax mandatory)
export const STUB = [['401(k)', K401, 'pre'], ["健康保険", HEALTH, 'pre'], ["連邦所得税", FEDW, 'tax'], ["州所得税", STATE, 'tax'],
  ["社会保障", SS, 'tax'], ["メディケア", MED, 'tax']];
export const MANDATORY = r2(sum(STUB.filter(l => l[2] === 'tax').map(l => l[1]))), VOLUNTARY = r2(K401 + HEALTH);
// the year: her return settles the federal income tax withheld against what she owes on the schedule above
export const YEAR_TAXABLE = TAXABLE * PAY.periods - STD;             // $32,320
export const YEAR_TAX = r2(taxOn(YEAR_TAXABLE));                     // $3,638.40
export const YEAR_WITHHELD = FEDW * PAY.periods;                     // $3,900
export const REFUND = r2(YEAR_WITHHELD - YEAR_TAX);                  // $261.60
// what the pretax 401(k) costs her paycheck: $100 less the federal and state income tax it saves
export const K401_SAVE = r2(K401 * (marginal(YEAR_TAXABLE) + PAY.state));   // $16
export const STUB_RUN = 18;
// the blocks drop one by one through the first half, hold, and lift away at the end
export const stubG = (c, i) => { const u = frac(c / STUB_RUN); return smooth(0.04 + i * 0.07, 0.1 + i * 0.07, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 5.1 from net pay to a monthly budget ----------
export const MONTH_NET = r2(NET * PAY.periods / 12);                 // $3,142.36
// hypothetical monthly plan: [line, $, need/want, fixed/variable]
export const BUDGET = [['rent', 1100, 'need', 'fixed'], ["光熱費と通信費", 180, 'need', 'variable'], ['groceries', 400, 'need', 'variable'],
  ['transportation', 300, 'need', 'variable'], ["自動車保険と賃貸保険", 150, 'need', 'fixed'], ["学生ローン", 200, 'need', 'fixed'],
  ["外食と遊び", 250, 'want', 'variable'], ["定額サービスなど", 150, 'want', 'variable']];
export const NEEDS = sum(BUDGET.filter(b => b[2] === 'need').map(b => b[1])), WANTS = sum(BUDGET.filter(b => b[2] === 'want').map(b => b[1]));
export const FIXED = sum(BUDGET.filter(b => b[3] === 'fixed').map(b => b[1]));
export const SAVE = r2(MONTH_NET - NEEDS - WANTS);                   // what is left to save: $412.36
export const RULE = [0.5, 0.3, 0.2];                                 // the 50/30/20 rule of thumb: needs, wants, saving
export const RENT_SHARE = BUDGET[0][1] / MONTH_NET;
export const EMERGENCY = [3, 6].map(m => m * (NEEDS));               // 3 to 6 months of needs
export const BUD_RUN = 16;
export const budG = c => { const u = frac(c / BUD_RUN); return smooth(0.04, 0.5, u) * (1 - smooth(0.9, 0.98, u)); };

// ---------- 5.2 insurance as a pool: 100 drivers, each with a 2% chance of a $15,000 loss in a year ----------
export const POOL = { n: 100, p: 0.02, loss: 15000, premium: 360, run: 16 };
export const EXP_LOSS = POOL.p * POOL.loss;                          // $300 a driver
export const POOL_IN = POOL.n * POOL.premium;                        // $36,000
export const POOL_OUT = Math.round(POOL.n * POOL.p) * POOL.loss;     // two claims: $30,000
export const POOL_LEFT = POOL_IN - POOL_OUT;                         // $6,000 for the insurer's costs and profit
export const HIT = [23, 71];                                         // which two drivers have the loss this year (fixed, not random)
export function poolAt(c) {
  const u = frac(c / POOL.run);
  return { u, pay: smooth(0.05, 0.4, u), hit: smooth(0.48, 0.6, u), claim: smooth(0.62, 0.78, u), off: smooth(0.9, 0.98, u) };
}
export const RISKS = [['personal', "自分の健康と生命：けが、病気"], ['property', "自分の持ち物：車、家、身の回りのもの"], ['liability', "自分が他人に与える損害：相手の車、相手の健康"]];

// ---------- 5.2 kinds of insurance, and the risks each covers ----------
// covers: [personal, property, liability]
export const POLICIES = [
  { name: "健康", covers: [1, 0, 0], what: "医学的に必要な治療。予防医療も多い", note: "従業員の福利厚生であることが多く、雇用主が保険料の一部を払う" },
  { name: "自動車", covers: [1, 1, 1], what: "自分の車の損害、けが、自分が与えた損害", note: "賠償責任補償はほとんどの州で義務" },
  { name: "住宅所有者向けまたは賃貸向け", short: "住宅または賃貸", covers: [0, 1, 1], what: "自宅や持ち物、訪問者のけが", note: "住宅ローンの貸し手は物件の保険を求める" },
  { name: "生命", covers: [1, 0, 0], what: "被保険者が亡くなった場合に受取人へ支払われる", note: "扶養家族の収入を補う" },
  { name: "延長保証", covers: [0, 1, 0], what: "高額な買い物1つの修理", note: "保険のように働くサービス契約" },
];
export const POL_RUN = 20;
export const polAt = c => turn(c, POL_RUN, POLICIES.length);

// ---------- 5.2 premium against deductible: two hypothetical health plans ----------
// A simplification: no coinsurance or copays; the plan pays everything above the deductible.
export const PLANS = [{ name: "免責額が低い", prem: 150, ded: 500 }, { name: "免責額が高い", prem: 100, ded: 2000 }];
export const planCost = (p, L) => 12 * p.prem + Math.min(L, p.ded);  // a year's premiums plus what she pays of a loss L
export const DED_CROSS = 12 * (PLANS[0].prem - PLANS[1].prem) + PLANS[0].ded;   // $1,100: past it the low deductible costs less
export const DED = { run: 16, max: 4000 };
export const dedL = c => { const u = frac(c / DED.run); return DED.max * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)); };

// ---------- 5.2 three loan offers for $400 over two weeks ----------
// A payday loan's fee of $15 per $100 borrowed for 14 days, as an annual rate: the CFPB's own example works out ~400%.
export const LOANS = [{ name: "信用組合のローン", apr: 0.18 }, { name: "クレジットカード", apr: 0.24 }, { name: "ペイデイローン", fee: 60 }];
export const LOAN = { amt: 400, days: 14 };
export const PAYDAY_APR = LOANS[2].fee / LOAN.amt * 365 / LOAN.days;  // 391%
export const loanApr = l => l.apr ?? PAYDAY_APR;
export const loanCost = l => l.fee ?? r2(LOAN.amt * l.apr * LOAN.days / 365);   // simple interest for 14 days
export const FRAUD_RUN = 15;
export const fraudG = (c, i) => { const u = frac(c / FRAUD_RUN); return smooth(0.05 + i * 0.15, 0.2 + i * 0.15, u) * (1 - smooth(0.88, 0.98, u)); };

// ---------- 5.3 a home: the monthly payment on a fixed-rate mortgage ----------
export const HOME = { price: 300000, down: 0.2 };
export const LOAN_AMT = HOME.price * (1 - HOME.down);                // $240,000
export const payment = (P, rate, years) => { const r = rate / 12, n = years * 12; return r === 0 ? P / n : P * r / (1 - (1 + r) ** -n); };
export const MORT = { run: 18, lo: 0.03, hi: 0.09, eg: 0.06, terms: [30, 15] };
export const PAY30 = payment(LOAN_AMT, MORT.eg, 30), PAY15 = payment(LOAN_AMT, MORT.eg, 15);
export const INT30 = PAY30 * 360 - LOAN_AMT, INT15 = PAY15 * 180 - LOAN_AMT;
export const mortRate = c => { const u = frac(c / MORT.run); return MORT.lo + (MORT.hi - MORT.lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)); };
// education: a hypothetical year at college, and how it is paid for
export const COLLEGE = [["給付金と奨学金", 9000], ['savings', 6000], ['work-study', 2500], ["連邦学生ローン", 5500]];
export const COLLEGE_COST = sum(COLLEGE.map(c => c[1]));

// ---------- 5.3 retirement: a hypothetical couple's monthly income, source by source ----------
export const RETIRE = [["社会保障", 2600], ["雇用主の制度（401(k)）", 1500], ["個人の投資（IRA）", 700], ["パートタイムの仕事", 600]];
export const RET_TOTAL = sum(RETIRE.map(r => r[1]));
export const RET_NEED = 5000;                                        // what they expect to spend a month
export const RET_RUN = 16;
export const retG = (c, i) => { const u = frac(c / RET_RUN); return smooth(0.05 + i * 0.13, 0.17 + i * 0.13, u) * (1 - smooth(0.9, 0.98, u)); };
// automation: $50 moved to savings on every payday, without a decision
export const AUTO = { per: 50, periods: 26 };

// ---------- 5.3 financial assets: risk against expected return (illustrative, not data) ----------
// risk: how far a typical year's return swings either way (percentage points); ret: expected yearly return (%)
export const ASSETS = [
  { name: "普通預金口座", risk: 0, ret: 2, insured: true }, { name: "CD", risk: 0, ret: 3.5, insured: true },
  { name: "国債", risk: 5, ret: 4 }, { name: "債券投資信託", risk: 9, ret: 5 },
  { name: "株式投資信託", risk: 16, ret: 8 }, { name: "1社の株式", risk: 35, ret: 9 },
];
export const FDIC = 250000;                                          // FDIC (and NCUA) insurance, per depositor, per bank, per account category
export const ASSET_RUN = 18;
export const assetAt = c => turn(c, ASSET_RUN, ASSETS.length);

// ---------- 5.3 compounding: two savers, $2,400 a year at a hypothetical 7% ----------
// Ana saves from 25 through 34, then stops; Ben saves from 35 through 64. Each deposit goes in at the end of the year.
export const CMP = { per: 2400, rate: 0.07, start: 25, end: 65 };
export const SAVERS = [{ name: "アナ", from: 25, to: 35 }, { name: "ベン", from: 35, to: 65 }];
// balance at age a (a whole number or between): grown by the rate, a deposit at the end of each saving year
export function balance(sv, a) {
  let b = 0;
  for (let y = CMP.start; y < Math.floor(a); y++) { b *= 1 + CMP.rate; if (y >= sv.from && y < sv.to) b += CMP.per; }
  return b * (1 + CMP.rate) ** (a - Math.floor(a));
}
export const PUT_IN = SAVERS.map(s => (s.to - s.from) * CMP.per);   // $24,000 and $72,000
export const AT65 = SAVERS.map(s => balance(s, CMP.end));
export const CMP_RUN = 24;
export const cmpAge = c => { const u = frac(c / CMP_RUN); return CMP.start + (CMP.end - CMP.start) * smooth(0.03, 0.85, u); };

// ---------- 5.3 what eats a return: a 1% fee and 3% inflation on $10,000 over 30 years ----------
export const DRAG = { P: 10000, years: 30, ret: 0.07, fee: 0.01, infl: 0.03 };
export const growNom = t => DRAG.P * (1 + DRAG.ret) ** t;
export const growFee = t => DRAG.P * (1 + DRAG.ret - DRAG.fee) ** t;
export const growReal = t => DRAG.P * ((1 + DRAG.ret - DRAG.fee) / (1 + DRAG.infl)) ** t;   // in today's dollars
export const REAL_RATE = (1 + DRAG.ret - DRAG.fee) / (1 + DRAG.infl) - 1;
export const D30 = [growNom(DRAG.years), growFee(DRAG.years), growReal(DRAG.years)];
export const DRAG_RUN = 24;
export const dragT = c => { const u = frac(c / DRAG_RUN); return DRAG.years * smooth(0.03, 0.85, u); };
// long-term capital gains rates (federal, assets held over a year): 0%, 15% or 20% by income (IRS Topic 409)
export const LTCG = [0, 15, 20];

// ---------- 5.3 time horizon and diversification: $10,000 over 10 years, three hypothetical paths ----------
// yearly returns (%), made up: stocks fall hard in year 3 and recover; bonds are steady; the mix is 60% stocks, 40% bonds,
// rebalanced each year
export const RET_STOCK = [12, 9, -30, 22, 15, 8, 14, -6, 18, 11];
export const RET_BOND = [4, 3, 5, 2, 4, 3, 4, 4, 3, 4];
export const MIX_W = 0.6;
export const RET_MIX = RET_STOCK.map((s, i) => MIX_W * s + (1 - MIX_W) * RET_BOND[i]);
export const path = rets => rets.reduce((a, r) => [...a, a.at(-1) * (1 + r / 100)], [10000]);   // value at the end of each year
export const PATHS = [path(RET_STOCK), path(RET_BOND), path(RET_MIX)];
export const valAt = (k, t) => { const p = PATHS[k], i = Math.min(Math.floor(t), p.length - 2), f = t - i; return p[i] + (p[i + 1] - p[i]) * f; };
export const MIX = { run: 20, years: 10, need: 3 };                  // a short horizon: the money is needed after year 3
export const mixT = c => { const u = frac(c / MIX.run); return MIX.years * smooth(0.03, 0.85, u); };
