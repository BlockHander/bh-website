// Hash functions: every number the pages quote and the figure draws. Every digest is SHA-256 computed by ../crypto.js
// (checked against node's crypto), never typed; counts (flipped bits, blocks, proof lengths, the first collision of a
// 16-bit hash) are computed from those digests here. Each scene reads one clock (seconds) through T(s, key), its time
// within its own loop; with reduced motion each holds its still (STILL).
import { sha256, chainOf, blocksOf, bitsOf, bitDiff, merkleLevels, merkleProof, merkleVerify, short, ROUNDS, DIGEST_BITS, BLOCK_BITS } from '../crypto.js';
export { sha256, short, ROUNDS, DIGEST_BITS, BLOCK_BITS, bitsOf };

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { hash: 18, aval: 16, bday: 20, rounds: 18, chain: 20, merkle: 20, commit: 18 };
export const STILL = { hash: 4.6, aval: 12, bday: 15, rounds: 15, chain: 13, merkle: 14, commit: 13 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// a loop split into n equal turns: which turn, and how far into it (0..1)
export const turn = (t, run, n) => { const per = run / n, k = Math.min(n - 1, Math.floor(t / per)); return { k, w: (t - k * per) / per }; };

// ---------- the opener: three inputs, one size of output ----------
export const INPUTS = ["Atlas", 'atlas', "Bob को 5 सिक्के दो। Carol को 2 सिक्के दो। Dave को 1 सिक्का दो। हस्ताक्षर, Alice।"];
export const DIGESTS = INPUTS.map(sha256);
export const HEX_DIGITS = DIGEST_BITS / 4;                 // 64 hex digits, 4 bits each
export const hashAt = t => { const { k, w } = turn(t, RUN.hash, INPUTS.length); return { k, w, feed: ss(0.06, 0.36, w), out: ss(0.42, 0.56, w), fade: gb(w, 0, 0.05, 0.9, 0.98) }; };
export const bytesOf = s => new TextEncoder().encode(s).length;

// ---------- 1.1 the avalanche effect: one character changed ----------
export const AV = ["Bob को 5 सिक्के दो", "Bob को 6 सिक्के दो"];
export const AV_D = AV.map(sha256);
export const AV_BITS = AV_D.map(bitsOf);
export const AV_FLIP = bitDiff(...AV_D);                   // bits that differ out of 256
export const AV_GRID = 16;                                 // the figure lays the 256 bits out 16 × 16
// the loop reveals the comparison row by row
export const avAt = t => { const u = t / RUN.aval; return { u, rows: Math.round(AV_GRID * ss(0.15, 0.75, u)), fade: gb(u, 0, 0.04, 0.94, 0.99) }; };
export const flippedIn = rows => { let n = 0; for (let i = 0; i < rows * AV_GRID; i++) n += AV_BITS[0][i] !== AV_BITS[1][i]; return n; };

// ---------- 1.2 the birthday bound ----------
// a toy hash: the first 16 bits (4 hex digits) of SHA-256, so N = 65,536 outputs; hash "tx 0", "tx 1", … until two match
export const TOY_BITS = 16, TOY_N = 2 ** TOY_BITS;
export const toy = s => sha256(s).slice(0, TOY_BITS / 4);
export const FIRST_COLLISION = (() => { const seen = new Map(); for (let i = 0; ; i++) { const h = toy(`tx ${i}`); if (seen.has(h)) return { a: seen.get(h), b: i, h, tries: i + 1 }; seen.set(h, i); } })();
// probability that n random outputs from N are not all different: 1 − ∏(1 − i/N), and the approximation 1 − e^(−n(n−1)/2N)
export const pCollide = (n, N = TOY_N) => { let q = 1; for (let i = 1; i < n; i++) q *= 1 - i / N; return 1 - q; };
export const pApprox = (n, N = TOY_N) => 1 - Math.exp(-n * (n - 1) / (2 * N));
// the n where the chance first reaches one half: about 1.1774 √N
export const halfAt = N => { let n = 1; while (pCollide(n, N) < 0.5) n++; return n; };
export const HALF_TOY = halfAt(TOY_N), HALF_DAYS = halfAt(365);
export const BDAY_MAX = 900;                               // the graph's n axis
export const bdayAt = t => { const u = t / RUN.bday; return { u, n: Math.round(BDAY_MAX * ss(0.05, 0.85, u)), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 1.3 inside SHA-256: blocks and the chaining value ----------
export const LONG = "Alice, Bob को 5 सिक्के देती है। Bob, Carol को 2 सिक्के देता है। Carol, Dave को 1 सिक्का देती है। Dave, Erin को 3 सिक्के देता है।";
export const LONG_BLOCKS = blocksOf(LONG), LONG_CHAIN = chainOf(LONG), LONG_BYTES = bytesOf(LONG);
export const PAD_BYTES = LONG_BLOCKS * BLOCK_BITS / 8 - LONG_BYTES;   // the 1 bit, the zeros and the 8-byte length
export const roundsAt = t => { const u = t / RUN.rounds, x = ss(0.05, 0.85, u) * LONG_BLOCKS; return { u, x, blk: Math.min(LONG_BLOCKS - 1, Math.floor(x)), round: Math.min(ROUNDS, Math.floor(frac(x) * ROUNDS + 1e-9) + (x >= LONG_BLOCKS ? ROUNDS : 0)), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 1.4 hash pointers: a chain of records, one tampered ----------
export const RECORDS = ["Alice, Bob को 5 देती है", "Bob, Carol को 2 देता है", "Carol, Dave को 1 देती है", "Dave, Erin को 3 देता है", "Erin, Alice को 4 देती है"];
export const TAMPER = { k: 1, to: "Bob, Carol को 20 देता है" };
// each record's hash covers its data and the previous record's hash (the first points at 64 zeros)
export function chainHashes(recs) { let prev = '0'.repeat(64); return recs.map(d => (prev = sha256(prev + d))); }
export const CHAIN = chainHashes(RECORDS);
export const CHAIN_T = chainHashes(RECORDS.map((d, i) => (i === TAMPER.k ? TAMPER.to : d)));
export const chainAt = t => { const u = t / RUN.chain; return { u, edit: ss(0.2, 0.3, u) - ss(0.88, 0.95, u), wave: ss(0.3, 0.75, u) * (RECORDS.length - TAMPER.k) }; };
// records from k on have new hashes; the stored pointer in record k + 1 no longer matches
export const brokenLink = TAMPER.k + 1;

// ---------- 1.5 Merkle trees ----------
export const TXS = ["Alice → Bob 5", "Bob → Carol 2", "Carol → Dave 1", "Dave → Erin 3", "Erin → Fay 4", "Fay → Gus 6", "Gus → Hal 2", "Hal → Ida 1"];
export const LEVELS = merkleLevels(TXS);
export const ROOT = LEVELS.at(-1)[0];
export const PROVE = 5;                                    // prove 'Fay → Gus 6' is in the tree
export const PROOF = merkleProof(LEVELS, PROVE);
export const PROOF_OK = merkleVerify(TXS[PROVE], PROOF, ROOT);
export const DEPTH = LEVELS.length - 1;                    // 3 for 8 leaves
export const proofLen = n => Math.ceil(Math.log2(n));
export const SCALE = [8, 1024, 1e6, 1e9].map(n => [n, proofLen(n)]);
export const merkleAt = t => { const u = t / RUN.merkle; return { u, up: ss(0.1, 0.7, u) * DEPTH, fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 1.6 commitments: seal a guess, reveal it later ----------
export const COMMIT = { guess: 'heads', salt: '7f3a91c2e05b', also: 'tails' };
export const C_HASH = sha256(COMMIT.salt + COMMIT.guess);
export const C_OTHER = sha256(COMMIT.salt + COMMIT.also);
export const C_NOSALT = [sha256('heads'), sha256('tails')];
export const commitAt = t => { const u = t / RUN.commit; return { u, seal: ss(0.08, 0.25, u), send: ss(0.28, 0.45, u), open: ss(0.58, 0.72, u), check: ss(0.74, 0.84, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };
