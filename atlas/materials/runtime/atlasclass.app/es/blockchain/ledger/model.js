// Transactions and blocks: every number the pages quote and the figure draws. Amounts are whole satoshis (10⁸ to a
// coin) so sums are exact; the fee is computed, never typed. The Bitcoin genesis block's header is rebuilt from its six
// published fields and hashed (SHA-256 twice, by ../crypto.js) to its well-known hash, which GENESIS.ok checks. The
// script page runs a real P2PKH script on a small stack machine here (signature checking stands in as a flag).
import { sha256, sha256hex, fromHex } from '../crypto.js';
export { sha256 };

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { ledger: 16, utxo: 18, script: 21, account: 16, header: 18, blocks: 20, mempool: 20 };
export const STILL = { ledger: 9, utxo: 13, script: 18, account: 11, header: 14, blocks: 13, mempool: 15 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

export const SAT = 100_000_000;
export const coins = sat => `${(sat / SAT).toFixed(sat % 1_000_000 ? 4 : 2)}`;

// ---------- the opener: everyone keeps a copy; a payment is broadcast to all ----------
export const NODES = 8;
export const ledgerAt = t => { const u = t / RUN.ledger; return { u, spread: ss(0.1, 0.6, u), fade: gb(u, 0, 0.03, 0.92, 0.98) }; };

// ---------- 3.1 the UTXO model: two coins in, two out, the difference is the fee ----------
export const UTXO = { ins: [["Alice", 3 * SAT], ["Alice", 4 * SAT]], outs: [["Péndulo", 5 * SAT], ["Alice (cambio)", 199_000_000]] };
export const IN_SUM = UTXO.ins.reduce((s, [, v]) => s + v, 0), OUT_SUM = UTXO.outs.reduce((s, [, v]) => s + v, 0), FEE = IN_SUM - OUT_SUM;
export const utxoAt = t => { const u = t / RUN.utxo; return { u, consume: ss(0.12, 0.4, u), make: ss(0.45, 0.72, u), fade: gb(u, 0, 0.03, 0.92, 0.98) }; };

// ---------- 3.2 Script: P2PKH run on a stack ----------
// the unlocking script (from the spender) then the locking script (on the output); <pkh> is the hash in the output
export const SCRIPT = ['<sig>', '<pubKey>', 'OP_DUP', 'OP_HASH160', '<pkh>', 'OP_EQUALVERIFY', 'OP_CHECKSIG'];
export const UNLOCK = 2;   // the first two items come from the spender
export function run(script, { keyMatches = true, sigValid = true } = {}) {
  const st = [], trace = [];
  for (const op of script) {
    if (op === 'OP_DUP') st.push(st.at(-1));
    else if (op === 'OP_HASH160') st.push(st.pop() === '<pubKey>' && keyMatches ? 'hash(pubKey)' : 'hash(other key)');
    else if (op === 'OP_EQUALVERIFY') { const a = st.pop(), b = st.pop(); const eq = (a === '<pkh>' && b === 'hash(pubKey)'); if (!eq) { trace.push([op, [...st], 'fail']); return { ok: false, trace }; } }
    else if (op === 'OP_CHECKSIG') { st.pop(); st.pop(); st.push(sigValid ? 'TRUE' : 'FALSE'); }
    else st.push(op);
    trace.push([op, [...st], '']);
  }
  return { ok: st.length === 1 && st[0] === 'TRUE', trace };
}
export const RUN_OK = run(SCRIPT), RUN_BAD = run(SCRIPT, { keyMatches: false });
export const scriptAt = t => { const u = t / RUN.script; return { u, step: Math.min(SCRIPT.length, Math.floor(ss(0.04, 0.86, u) * SCRIPT.length + 1e-9)) }; };

// ---------- 3.3 the account model: balances and a nonce ----------
export const ACCT = { alice: 10 * SAT, bob: 3 * SAT, nonce: 7, send: 4 * SAT };
export const AFTER = { alice: ACCT.alice - ACCT.send, bob: ACCT.bob + ACCT.send, nonce: ACCT.nonce + 1 };
export const accountAt = t => { const u = t / RUN.account; return { u, send: ss(0.1, 0.35, u), applied: u >= 0.38, replay: ss(0.55, 0.75, u), fade: gb(u, 0, 0.03, 0.92, 0.98) }; };

// ---------- 3.4 the block header: 80 bytes, the genesis block's ----------
export const FIELDS = [['version', 4], ["hash del bloque anterior", 32], ["Raíz de Merkle", 32], ['time', 4], ["bits (objetivo)", 4], ['nonce', 4]];
export const HEADER_BYTES = FIELDS.reduce((s, [, b]) => s + b, 0);
// the genesis block (3 January 2009), as published; numbers are written little-endian, hashes byte-reversed
export const GENESIS = { version: 1, prev: '0'.repeat(64), root: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b', time: 1231006505, bits: 0x1d00ffff, nonce: 2083236893, hash: '000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f' };
const le = (n, bytes) => Array.from({ length: bytes }, (_, i) => (Math.floor(n / 256 ** i) & 255).toString(16).padStart(2, '0')).join('');
const rev = h => h.match(/../g).reverse().join('');
export const GENESIS_HEX = le(GENESIS.version, 4) + rev(GENESIS.prev) + rev(GENESIS.root) + le(GENESIS.time, 4) + le(GENESIS.bits, 4) + le(GENESIS.nonce, 4);
export const GENESIS_HASH = rev(sha256hex(sha256hex(GENESIS_HEX)));
GENESIS.ok = GENESIS_HASH === GENESIS.hash && GENESIS_HEX.length / 2 === HEADER_BYTES;
export const GENESIS_DATE = new Date(GENESIS.time * 1000).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
export const ZEROS = GENESIS_HASH.match(/^0*/)[0].length;
export const headerAt = t => { const u = t / RUN.header; return { u, field: Math.min(FIELDS.length - 1, Math.floor(ss(0.04, 0.8, u) * FIELDS.length)), hash: u > 0.82 }; };

// ---------- 3.5 blocks chained by their headers; a transaction changed deep in the chain ----------
export const BLOCKS = [["A→B 5", "C→D 2"], ["B→E 1", "D→F 2"], ["E→G 1", "F→A 1"], ["G→H 1", "A→C 3"]];
const root2 = txs => sha256(sha256(txs[0]) + sha256(txs[1]));
export function headers(blocks) { let prev = '0'.repeat(64); return blocks.map(txs => { const r = root2(txs), h = sha256(prev + r); const o = { prev, root: r, hash: h }; prev = h; return o; }); }
export const HDR = headers(BLOCKS);
export const EDIT = { b: 1, i: 0, to: "B→E 9" };
export const HDR_T = headers(BLOCKS.map((txs, b) => txs.map((x, i) => (b === EDIT.b && i === EDIT.i ? EDIT.to : x))));
export const blocksAt = t => { const u = t / RUN.blocks; return { u, edit: ss(0.18, 0.26, u) - ss(0.88, 0.95, u), wave: ss(0.3, 0.7, u) * 3 }; };

// ---------- 3.6 the mempool: fee rates, a full block, and a double spend ----------
// [id, fee rate (sat/vB), size (vB)]; tx 'A2' spends the same coin as 'A1'
export const POOL = [['A1', 12, 220], ['A2', 30, 220], ['t3', 45, 250], ['t4', 8, 400], ['t5', 22, 300], ['t6', 5, 180], ['t7', 18, 350], ['t8', 60, 200], ['t9', 2, 260]];
export const CONFLICT = ['A1', 'A2'];
export const CAP = 1500;   // the figure's block space, vB (a real block holds about a million)
// a miner fills the block in order of fee rate, skipping a transaction that conflicts with one already in
export function fill(pool, cap) {
  const inBlock = [], used = new Set(); let size = 0;
  for (const tx of [...pool].sort((a, b) => b[1] - a[1])) {
    if (CONFLICT.includes(tx[0]) && CONFLICT.some(c => used.has(c))) continue;
    if (size + tx[2] > cap) continue;
    inBlock.push(tx); used.add(tx[0]); size += tx[2];
  }
  return { inBlock, size, fees: inBlock.reduce((s, t) => s + t[1] * t[2], 0) };
}
export const BLOCK = fill(POOL, CAP);
export const WINNER = BLOCK.inBlock.find(t => CONFLICT.includes(t[0]))?.[0], LOSER = CONFLICT.find(c => c !== WINNER);
export const mempoolAt = t => { const u = t / RUN.mempool; return { u, pick: Math.min(BLOCK.inBlock.length, Math.floor(ss(0.1, 0.7, u) * BLOCK.inBlock.length + 1e-9)), drop: ss(0.74, 0.84, u), fade: gb(u, 0, 0.03, 0.94, 0.99) }; };
export const MAX_WEIGHT = 4_000_000;
