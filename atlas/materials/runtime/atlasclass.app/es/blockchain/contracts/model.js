// Smart contracts and scaling: every number the pages quote and the figure draws. The EVM trace is run here on a real
// stack with the Yellow Paper's gas costs (PUSH1 3, ADD 3, MUL 5); the base fee follows EIP-1559's update rule (London,
// August 2021): it moves by (used − target) / target / 8 per block, at most 12.5%. The reentrancy drain and the
// channel balances are simulated step by step. Amounts in the scenes are hypothetical.
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { counter: 18, evm: 20, fee: 20, reenter: 20, token: 18, rollup: 20, channel: 20 };
export const STILL = { counter: 14, evm: 17, fee: 17, reenter: 17, token: 14, rollup: 12, channel: 18.5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: a counter contract called three times ----------
export const CALLS = ["Alice", "Péndulo", "Carol"];
export const counterAt = t => { const u = t / RUN.counter, k = CALLS.length * ss(0.05, 0.85, u); return { u, k, count: Math.floor(k + 0.15) }; };

// ---------- 6.1 the EVM: a stack machine, every step paid in gas ----------
export const GAS = { PUSH1: 3, ADD: 3, MUL: 5 };
export const PROG = [['PUSH1', 2], ['PUSH1', 3], ['ADD'], ['PUSH1', 4], ['MUL']];
export const TRACE = (() => {
  const st = [], out = []; let gas = 0;
  for (const [op, arg] of PROG) {
    if (op === 'PUSH1') st.push(arg); else { const b = st.pop(), a = st.pop(); st.push(op === 'ADD' ? a + b : a * b); }
    gas += GAS[op]; out.push({ op: arg === undefined ? op : `${op} ${arg}`, stack: [...st], gas });
  }
  return out;
})();
export const GAS_TOTAL = TRACE.at(-1).gas, RESULT = TRACE.at(-1).stack[0];
export const evmAt = t => { const u = t / RUN.evm; return { u, k: Math.min(PROG.length - 1, Math.floor(PROG.length * ss(0.05, 0.85, u))) }; };

// ---------- 6.2 EIP-1559: base fee burned, tip to the proposer ----------
export const TRANSFER_GAS = 21000;
export const LIMIT = 30_000_000, TARGET = LIMIT / 2;       // the gas limit from London until early 2025
export const BASE0 = 10;                                    // gwei, hypothetical
export const FULL = [1, 1, 1, 1, 0.5, 0.5, 0, 0, 0.75, 1];  // hypothetical: each block's gas used as a share of the limit
export const nextBase = (b, used) => b * (1 + (used - TARGET) / TARGET / 8);
export const BASES = FULL.reduce((a, f) => [...a, nextBase(a.at(-1), f * LIMIT)], [BASE0]);   // fee in force for block i
export const TIP = 2;                                       // gwei, hypothetical
export const feeAt = t => { const u = t / RUN.fee; return { u, n: Math.max(1, Math.round(FULL.length * ss(0.04, 0.85, u))) }; };
export const TX_COST = (b, tip = TIP) => TRANSFER_GAS * (b + tip);   // gwei
export const MAX_TRANSFERS = Math.floor(LIMIT / TRANSFER_GAS), BLOCK_S = 12;

// ---------- 6.3 reentrancy: the vault pays before it updates the balance ----------
export const VAULT = 10, DEPOSIT = 1;                       // ETH: the vault holds 9 from others plus the attacker's 1
export const DRAIN = (() => { let vault = VAULT, steps = []; while (vault >= DEPOSIT) { vault -= DEPOSIT; steps.push(vault); } return steps; })();
export const reenterAt = t => { const u = t / RUN.reenter; return { u, k: Math.min(DRAIN.length, Math.floor((DRAIN.length + 1) * ss(0.05, 0.85, u))) }; };
export const DAO = { date: "17 de junio de 2016", eth: "3.6 millones", fork: "20 de julio de 2016" };

// ---------- 6.4 a token: a table of balances inside one contract ----------
export const HOLDERS = [["Alice", 100], ["Péndulo", 50], ["Carol", 0]];
export const SENDS = [[0, 2, 30], [1, 2, 20], [2, 0, 5]];   // [from, to, amount]
export const BALS = SENDS.reduce((a, [f, to, x]) => { const b = [...a.at(-1)]; b[f] -= x; b[to] += x; return [...a, b]; }, [HOLDERS.map(h => h[1])]);
export const SUPPLY = HOLDERS.reduce((s, h) => s + h[1], 0);
export const tokenAt = t => { const u = t / RUN.token; return { u, k: Math.min(SENDS.length, Math.floor((SENDS.length + 1) * ss(0.05, 0.85, u))) }; };

// ---------- 6.5 rollups: many transactions, one batch on the base chain ----------
export const BATCH = 48, BATCHES = 3;
export const rollupAt = t => { const u = t / RUN.rollup; return { u, n: BATCH * BATCHES * ss(0.04, 0.8, u) }; };
export const CHALLENGE_DAYS = 7;                            // the usual optimistic-rollup window
export const BLOBS = "13 de marzo de 2024";                      // Dencun: EIP-4844 blob data

// ---------- 6.6 a payment channel: two on-chain transactions, many payments between ----------
export const CH = { alice: 0.5, bob: 0.5 }, PAY = 0.02, NPAY = 20;
export const CHAN = Array.from({ length: NPAY + 1 }, (_, k) => [+(CH.alice - k * PAY).toFixed(2), +(CH.bob + k * PAY).toFixed(2)]);
export const channelAt = t => { const u = t / RUN.channel; return { u, open: ss(0.03, 0.1, u), k: Math.floor(NPAY * ss(0.12, 0.8, u)), close: ss(0.84, 0.92, u) }; };
