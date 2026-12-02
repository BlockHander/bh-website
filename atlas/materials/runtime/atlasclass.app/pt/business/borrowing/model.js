// Personal saving and borrowing: every number the pages quote and the figure draws. The people, accounts, rates and
// loans are hypothetical, made up to teach with, except where a comment cites a source. Money in dollars, time in
// months or years as named. Each scene reads one clock (seconds) and loops on RUN; with reduced motion it holds STILL.

export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 → 1 as u goes from a to b, eased
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const RUN = 24;
export const STILL = 15;
export const clk = s => (s.reduced ? STILL : s.c);
export const runU = c => frac(c / RUN);
// a quantity that grows over most of the loop, holds, and sinks back before it wraps (so the loop closes)
export const grow = (c, a = 0.04, b = 0.72) => { const u = runU(c); return smooth(a, b, u) * (1 - smooth(0.9, 0.99, u)); };
// n turns per loop: which one, and how far into it
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };

// ---------- the arithmetic of interest ----------
export const fv = (P, r, n, t) => P * (1 + r / n) ** (n * t);              // P compounded n times a year at APR r for t years
export const apy = (r, n) => (1 + r / n) ** n - 1;                         // the yearly rate after compounding
export const simple = (P, r, t) => P * (1 + r * t);
// a deposit d at the end of each period, at rate i a period, for n periods
export const annuity = (d, i, n) => (i ? d * ((1 + i) ** n - 1) / i : d * n);
export const depositFor = (goal, i, n) => goal * i / ((1 + i) ** n - 1);
// the level payment that repays P in n periods at rate i a period (an amortized loan)
export const payment = (P, i, n) => P * i / (1 - (1 + i) ** -n);
export function schedule(P, i, n) {
  const pay = payment(P, i, n), rows = [];
  let bal = P;
  for (let k = 1; k <= n; k++) { const int = bal * i, prin = pay - int; bal -= prin; rows.push({ k, int, prin, bal: Math.max(bal, 0) }); }
  return { pay, rows, interest: pay * n - P };
}
export const money = (v, d = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const pc = (v, d = 1) => `${+(100 * v).toFixed(d)}%`;

// ---------- opener: $200 a month into an account at 5% APR, compounded monthly, for 40 years ----------
export const OPEN = { d: 200, apr: 0.05, years: 40, step: 5 };
export const openBal = y => annuity(OPEN.d, OPEN.apr / 12, 12 * y);
export const openIn = y => OPEN.d * 12 * y;
export const OPEN_END = openBal(OPEN.years), OPEN_IN = openIn(OPEN.years), OPEN_INT = OPEN_END - OPEN_IN;   // ≈ $305,204; $96,000 deposited

// ---------- 3.1 why save: one month's net pay, split; the saving split again between three goals ----------
export const PAY = { net: 3200, spend: 2720, goals: [["fundo de emergência", 200], ['car', 160], ['retirement', 120]], months: 12 };
export const SAVE = PAY.net - PAY.spend;                                   // $480, 15%
export const SAVE_RATE = SAVE / PAY.net;

// ---------- 3.1 simple against compound interest on $1,000 at 5% a year ----------
export const SI = { P: 1000, r: 0.05, years: 30 };
export const SI_SIMPLE = simple(SI.P, SI.r, SI.years), SI_COMP = fv(SI.P, SI.r, 1, SI.years);     // $2,500; $4,321.94
export const SI_Y1 = fv(SI.P, SI.r, 1, 1), SI_Y2 = fv(SI.P, SI.r, 1, 2);                       // $1,050; $1,102.50

// ---------- 3.1 APY: one APR, compounded more often; and how long money takes to double ----------
export const APR6 = 0.06;
export const FREQ = [['annually', 1], ['quarterly', 4], ['monthly', 12], ['daily', 365]];
export const APYS = FREQ.map(([, n]) => apy(APR6, n));                    // 6.000%, 6.136%, 6.168%, 6.183%
export const DBL = [0.03, 0.06, 0.09];
export const dblExact = r => Math.log(2) / Math.log(1 + r);               // years to double, compounded yearly
export const DBL72 = DBL.map(r => 72 / (100 * r));                          // 24, 12, 8

// ---------- 3.1 incentives: a pre-tax retirement contribution with an employer match, per paycheck ----------
export const INC = { contrib: 200, tax: 0.22, match: 0.5 };
export const INC_TAKE = INC.contrib * (1 - INC.tax);                       // take-home pay falls $156
export const INC_TAXSAVE = INC.contrib * INC.tax;                          // $44 not paid in income tax
export const INC_MATCH = INC.contrib * INC.match;                          // $100 from the employer
export const INC_TOTAL = INC.contrib + INC_MATCH;                          // $300 saved

// ---------- 3.1 barriers: lifestyle inflation. Income grows 5% a year; spending grows with it, or only 2% ----------
export const LIFE = { inc0: 40000, g: 0.05, spend0: 38000, held: 0.02, years: 10 };
export const lifeInc = t => LIFE.inc0 * (1 + LIFE.g) ** t;
export const lifeA = t => LIFE.spend0 * (1 + LIFE.g) ** t;                 // spending keeps pace with income
export const lifeB = t => LIFE.spend0 * (1 + LIFE.held) ** t;              // spending held to 2% a year
const sumYears = f => Array.from({ length: LIFE.years }, (_, t) => f(t)).reduce((a, b) => a + b, 0);
export const LIFE_SAVED_A = sumYears(t => lifeInc(t) - lifeA(t)), LIFE_SAVED_B = sumYears(t => lifeInc(t) - lifeB(t));

// ---------- 3.1 inflation: $10,000 at 1% APY while prices rise 3% a year ----------
export const INF = { P: 10000, rate: 0.01, infl: 0.03, years: 20 };
export const infNom = t => INF.P * (1 + INF.rate) ** t;
export const infReal = t => INF.P * ((1 + INF.rate) / (1 + INF.infl)) ** t;       // in today's dollars
export const INF_NOM = infNom(INF.years), INF_REAL = infReal(INF.years);        // ≈ $12,202; ≈ $6,756

// ---------- 3.1 a savings plan: $6,000 for a car in 24 months, at 4% APR compounded monthly ----------
export const GOAL = { amt: 6000, months: 24, apr: 0.04 };
export const GOAL_I = GOAL.apr / 12;
export const GOAL_DEP = depositFor(GOAL.amt, GOAL_I, GOAL.months);           // ≈ $240.55 a month
export const GOAL_IN = GOAL_DEP * GOAL.months, GOAL_INT = GOAL.amt - GOAL_IN;
export const goalBal = m => annuity(GOAL_DEP, GOAL_I, m);
export const EMERG = { essentials: 2400, lo: 3, hi: 6 };                   // a common rule of thumb: 3 to 6 months of essentials

// ---------- 3.1 savings vehicles (hypothetical terms; real ones differ by institution) ----------
export const VEH = [
  { key: 'sav', name: "conta de poupança", apy: 0.02, min: 25, fee: 5, waive: 300, lock: 0 },
  { key: 'mma', name: "conta de mercado monetário (money market)", apy: 0.035, min: 2500, fee: 12, waive: 2500, lock: 0 },
  { key: 'cd', name: "CD de 12 meses", apy: 0.0425, min: 1000, fee: 0, waive: 0, lock: 12 },
];
// a year in the account with balance B: interest less any monthly fee charged below the waiver balance
export const vehNet = (v, B) => B * v.apy - (B < v.waive ? 12 * v.fee : 0);
export const VEH_BIG = 5000, VEH_SMALL = 1500;
export const FDIC = { limit: 250000, bal: 300000 };                         // FDIC: $250,000 per depositor, per insured bank, per ownership category (fdic.gov)
export const FDIC_OVER = FDIC.bal - FDIC.limit;

// ---------- 3.1 where else money sits: access against interest, insured or not (a qualitative map, 0 to 10) ----------
export const SPOTS = [
  { key: 'cash', name: 'cash', acc: 9.6, int: 0.3, ins: false },
  { key: 'checking', name: "conta corrente", acc: 8.9, int: 1.3, ins: true },
  { key: 'app', name: "conta de pagamento móvel", acc: 8.2, int: 0.3, ins: false },
  { key: 'crypto', name: "criptomoeda", acc: 5.2, int: 0.3, ins: false },
  { key: 'sav', name: "conta de poupança", acc: 5.8, int: 4.2, ins: true },
  { key: 'mma', name: "conta de mercado monetário (money market)", acc: 7.0, int: 6.0, ins: true },
  { key: 'cd', name: "certificado de depósito (CD)", acc: 1.4, int: 7.6, ins: true },
];

// ---------- 3.2 a bank between savers and borrowers ----------
export const BANK = { amt: 10000, dep: 0.02, loan: 0.08 };
export const BANK_PAYS = BANK.amt * BANK.dep, BANK_EARNS = BANK.amt * BANK.loan, BANK_SPREAD = BANK_EARNS - BANK_PAYS;
export const LENDERS = ["empresa de cartão de crédito", "loja de varejo", "credor hipotecário", 'payday lender', 'check casher', 'instant tax refund'];

// ---------- 3.2 secured and unsecured: hypothetical APRs for one borrower with good credit ----------
export const KINDS = [['mortgage', 0.065, true], ["financiamento de veículo", 0.075, true], ["empréstimo pessoal", 0.12, false], ["cartão de crédito", 0.22, false]];
export const KIND_PRINC = 10000;                                           // first-year interest on $10,000 at each rate
export const kindInt = r => KIND_PRINC * r;

// ---------- 3.2 a car loan: $20,000 at 7% APR for 60 months ----------
export const LOAN = { P: 20000, apr: 0.07, n: 60 };
export const LOAN_I = LOAN.apr / 12;
export const LS = schedule(LOAN.P, LOAN_I, LOAN.n);
export const LOAN_PAY = LS.pay, LOAN_INT = LS.interest, LOAN_TOTAL = LOAN_PAY * LOAN.n;     // ≈ $396.02, $3,761.44, $23,761.44
export const LOAN_FIRST = LS.rows[0], LOAN_LAST = LS.rows[LOAN.n - 1];
// the same loan, twice as big; and at a higher rate
export const LOAN_X2 = payment(2 * LOAN.P, LOAN_I, LOAN.n), LOAN_HI = { apr: 0.11 };
LOAN_HI.pay = payment(LOAN.P, LOAN_HI.apr / 12, LOAN.n); LOAN_HI.int = LOAN_HI.pay * LOAN.n - LOAN.P;
export const TERMS = [36, 60, 72].map(n => { const p = payment(LOAN.P, LOAN_I, n); return { n, pay: p, int: p * n - LOAN.P }; });

// ---------- 3.2 creditworthiness: hypothetical auto-loan APRs by FICO score range ----------
// the ranges are FICO's own (myFICO, "What is a credit score?": poor < 580, fair 580–669, good 670–739, very good
// 740–799, exceptional 800+); the rates are made up
export const TIERS = [[300, 580, 'poor', 0.18], [580, 670, 'fair', 0.13], [670, 740, 'good', 0.09], [740, 800, "muito bom", 0.07], [800, 850, 'exceptional', 0.06]];
export const rateAt = sc => (TIERS.find(t => sc < t[1]) || TIERS.at(-1))[3];
export const DTI = { debt: 1200, gross: 4800 };
export const DTI_R = DTI.debt / DTI.gross;                                 // 25%
// a payday loan: a $15 fee for each $100 borrowed for two weeks (the CFPB's example, consumerfinance.gov,
// "What are the costs and fees for a payday loan?": an APR of almost 400 percent)
export const PAYDAY = { fee: 15, per: 100, days: 14 };
export const PAYDAY_APR = PAYDAY.fee / PAYDAY.per * 365 / PAYDAY.days;    // ≈ 391%

// ---------- 3.2 what makes a FICO score (myFICO, "What's in my FICO Scores?": general weights for the population) ----------
export const FICO = [["histórico de pagamentos", 0.35], ["valores devidos", 0.30], ["tempo de histórico de crédito", 0.15], ["crédito novo", 0.10], ["diversidade de crédito", 0.10]];
export const UTIL = { bal: 1500, limit: 5000 };
export const UTIL_R = UTIL.bal / UTIL.limit;                               // 30%

// ---------- 3.2 a credit card: $3,000 at 24% APR; the minimum (3% of the balance, at least $25) against $150 a month ----------
export const CARD = { B: 3000, apr: 0.24, minPct: 0.03, floor: 25, fixed: 150 };
export const CARD_I = CARD.apr / 12;
export const cardMin = b => Math.max(CARD.floor, CARD.minPct * b);
// month by month: interest is added, then the payment comes off; returns the balance path and the totals
export function payoff(B, i, pay) {
  const path = [B]; let bal = B, interest = 0, months = 0;
  while (bal > 1e-9 && months < 1200) { const int = bal * i; interest += int; bal += int; bal -= Math.min(bal, pay(bal)); months++; path.push(bal); }
  return { path, interest, months };
}
export const CARD_MIN = payoff(CARD.B, CARD_I, cardMin);
export const CARD_FIX = payoff(CARD.B, CARD_I, () => CARD.fixed);
export const CARD_M1 = cardMin(CARD.B * (1 + CARD_I));                    // the first minimum payment
export const CARD_INT1 = CARD.B * CARD_I;                                  // the first month's interest, $60

// ---------- 3.2 better terms: a $25,000 car over 60 months ----------
export const CAR = { price: 25000, n: 60, down: 0.2 };
export const CAR_CASES = [["crédito razoável, sem entrada", 0, 0.13], ["crédito muito bom, sem entrada", 0, 0.07], ["crédito muito bom, 20% de entrada", CAR.down, 0.07]]
  .map(([name, d, r]) => { const P = CAR.price * (1 - d), p = payment(P, r / 12, CAR.n); return { name, down: CAR.price * d, P, r, pay: p, int: p * CAR.n - P }; });
