// Proof of stake and BFT: every number the pages quote and the figure draws. Proposers are really drawn: SHA-256
// (../crypto.js) of a seed and the slot number, taken modulo the total stake, picks the validator whose range of stake
// it lands in, so counts are counted, not typed. Fault bounds follow Lamport, Shostak and Pease (1982): n ≥ 3f + 1.
// Ethereum's timing is its consensus spec: 12-second slots, 32 slots per epoch, finality after two justified epochs.
import { sha256 } from '../crypto.js';

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { select: 20, bft: 20, overlap: 18, rounds: 20, epochs: 22, slash: 18, merge: 20 };
export const STILL = { select: 17, bft: 15, overlap: 13, rounds: 15, epochs: 18, slash: 14, merge: 15 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- opener: stake-weighted proposer selection ----------
export const STAKES = [32, 64, 32, 128, 96, 160];          // hypothetical validators' stakes, in ETH
export const TOTAL = STAKES.reduce((a, b) => a + b, 0);    // 512: divides 2^32, so the draw is exactly uniform
export const SEED = 208;   // the first seed whose 320 draws sit within 8% of the stake shares, for a readable figure; any seed converges
export const SLOTS = 320;
const CUM = STAKES.reduce((a, s) => [...a, a.at(-1) + s], [0]);
export const pick = slot => { const r = parseInt(sha256(`${SEED}/${slot}`).slice(0, 8), 16) % TOTAL; return CUM.findIndex((c, i) => r >= c && r < CUM[i + 1]); };   // the hash input is digits only, so translation never touches it
export const PICKS = Array.from({ length: SLOTS }, (_, k) => pick(k));
export const countTo = n => STAKES.map((_, v) => PICKS.slice(0, n).filter(p => p === v).length);
export const COUNTS = countTo(SLOTS);
export const selectAt = t => { const u = t / RUN.select; return { u, n: Math.max(1, Math.round(SLOTS * ss(0.04, 0.85, u))) }; };

// ---------- 5.1 Byzantine fault tolerance: n ≥ 3f + 1 ----------
export const fMax = n => Math.floor((n - 1) / 3);
export const quorum = n => n - fMax(n);                     // 2f + 1 when n = 3f + 1
export const NTABLE = [4, 7, 10, 100].map(n => [n, fMax(n), quorum(n)]);
export const BFT_N = 4, BFT_F = 1, TRAITOR = 3;             // four nodes, one lying
export const bftAt = t => { const u = t / RUN.bft; return { u, send: ss(0.08, 0.35, u), tally: ss(0.4, 0.6, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 5.2 quorum intersection ----------
export const QN = 7, QF = fMax(QN), QQ = quorum(QN);       // 7 nodes, f = 2, quorums of 5
export const QA = [0, 1, 2, 3, 4], QB = [2, 3, 4, 5, 6];
export const QBOTH = QA.filter(i => QB.includes(i));        // 3 = f + 1
export const minOverlap = n => 2 * quorum(n) - n;
export const overlapAt = t => { const u = t / RUN.overlap; return { u, a: ss(0.05, 0.2, u), b: ss(0.3, 0.45, u), both: ss(0.55, 0.7, u) }; };

// ---------- 5.3 rounds of votes (PBFT-style: propose, prepare, commit) ----------
export const RN = 4;
export const PHASES = [['propose', RN - 1], ['prepare', RN * (RN - 1)], ['commit', RN * (RN - 1)]];
export const MSGS = PHASES.reduce((s, [, k]) => s + k, 0);
export const msgs = n => (n - 1) + 2 * n * (n - 1);
export const roundsAt = t => { const u = t / RUN.rounds; return { u, ph: 3 * ss(0.05, 0.9, u) }; };

// ---------- 5.4 Ethereum: slots, epochs, checkpoints ----------
export const SLOT_S = 12, EPOCH_SLOTS = 32, EPOCH_S = SLOT_S * EPOCH_SLOTS, EPOCH_MIN = EPOCH_S / 60;
export const FINAL_EPOCHS = 2, FINAL_MIN = FINAL_EPOCHS * EPOCH_MIN;
export const SUPER = 2 / 3;
export const NEP = 4;                                       // epochs drawn
export const epochsAt = t => { const u = t / RUN.epochs; return { u, slot: NEP * EPOCH_SLOTS * ss(0.03, 0.9, u) }; };
// epoch e's checkpoint is justified once epoch e has passed (its votes are in), finalized once e + 1 is justified
export const status = (e, slot) => { const done = Math.floor(slot / EPOCH_SLOTS); return e + 2 <= done ? 'finalized' : e + 1 <= done ? 'justified' : 'pending'; };

// ---------- 5.5 slashing ----------
export const SN = 9;                                        // validators of equal stake
export const SQ = Math.ceil(SUPER * SN);                    // 6: two-thirds
export const SA = [0, 1, 2, 3, 4, 5], SB = [3, 4, 5, 6, 7, 8];
export const SBOTH = SA.filter(i => SB.includes(i));        // 3 = one third: all provably double-voted
export const MIN_DEPOSIT = 32, MAX_EFFECTIVE = 2048;        // ETH; the maximum since Pectra (EIP-7251, May 2025)
export const SLASH_EPOCHS = 8192, SLASH_DAYS = SLASH_EPOCHS * EPOCH_S / 86400;
export const MULT = 3;                                      // correlation penalty multiplier
export const corr = share => Math.min(1, MULT * share);     // share of stake lost when `share` of all stake is slashed together
export const slashAt = t => { const u = t / RUN.slash; return { u, a: ss(0.05, 0.2, u), b: ss(0.25, 0.4, u), both: ss(0.5, 0.65, u), cut: ss(0.7, 0.85, u) }; };

// ---------- 5.6 the Merge ----------
export const MERGE = "15 de septiembre de 2022", ENERGY_CUT = 99.95;   // ethereum.org's estimate of the energy saved
export const POW_N = 4, POS_N = 6;
export const mergeAt = t => { const u = t / RUN.merge; return { u, k: (POW_N + POS_N) * ss(0.05, 0.85, u) }; };
