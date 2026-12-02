// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Hash tables', sub: 'finding a key without searching for it',
    body: `
      <p class="lede">A <b>hash table</b> stores keys (and, in a map, a value with each) in an array of <b>m buckets</b>. A <b>hash function</b> h turns a key into a bucket index, so finding a key means computing h(key) and looking in one place: <b>O(1) expected</b> time for insert, search and delete.</p>
      <p>The figure inserts ${list(M.CH_KEYS)} into ${M.CH_M} buckets with h(k) = k mod ${M.CH_M}. Different keys can land in the same bucket, a <b>collision</b>: ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]} and ${M.CH_TABLE[1][2]} all leave remainder 1. Here each bucket keeps a <b>chain</b>, a linked list of its keys: ${chains}.</p>
      <p>Python’s dict and set and Java’s HashMap and HashSet are hash tables. This chapter covers hash functions (3.1), the two ways to handle collisions, chaining (3.2) and open addressing (3.3–3.4), resizing (3.5), what the load decides (3.6), and why collisions come sooner than you would guess (3.7).</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: 'Keys hashed into chained buckets',
  },
  {
    kicker: '3.1', title: 'Hash functions', sub: 'any key to a bucket index',
    body: `
      <p class="lede">A <b>hash function</b> maps every key to an index in 0 … m − 1. It must be <b>deterministic</b> (the same key always gives the same index) and should be fast and <b>spread keys evenly</b> over the buckets.</p>
      <p>For integers, the <b>division method</b> h(k) = k mod m works well when m is a prime not close to a power of 2. With m a power of 2, k mod m keeps only the lowest bits of k, and keys that differ only in their high bits all collide.</p>
      <p>A string is first turned into a number. A <b>polynomial hash</b> treats its characters as digits in base 31, evaluated by Horner’s rule:</p>
      ${pre(M.HASH)}
      <p>For ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, and ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. Java’s String.hashCode uses the same base 31 (in 32-bit arithmetic that wraps around).</p>
      <p>Adding the codes instead would give every anagram the same hash: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} all sum to ${M.ANAGRAMS[0].sum}, bucket ${sumMod}. The polynomial weights each position differently; it sends ${C('"cab"')} to bucket ${M.ANAGRAMS[0].bucket} and ${C('"abc"')} and ${C('"bca"')} to ${M.ANAGRAMS[1].bucket}. Those two still collide: with more possible keys than buckets, some collisions are unavoidable.</p>
      <p><b>Cryptographic</b> hash functions (SHA-256) add a further demand, that collisions be infeasible to find on purpose. Hash tables do not need that, and use faster functions.</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: 'Hashing a string, one character at a time',
  },
  {
    kicker: '3.2', title: 'Separate chaining', sub: 'each bucket a list',
    body: `
      <p class="lede">Under <b>separate chaining</b>, bucket i holds a list of every key with h(key) = i. Insert adds to that list; search and delete walk it.</p>
      ${pre(M.SEARCH)}
      <p>Searching for ${M.CH_PROBES[0].k} hashes to bucket ${M.CH_PROBES[0].bucket} and compares ${M.CH_PROBES[0].probes} keys. Searching for ${M.CH_PROBES[1].k}, which is absent, also lands in bucket ${M.CH_PROBES[1].bucket} and must walk the whole chain, ${M.CH_PROBES[1].probes} keys, to be sure.</p>
      <p>The <b>load factor</b> is <b>α = n/m</b>, keys per bucket: here ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. If the hash function spreads keys uniformly and independently, the average chain has length α, so an unsuccessful search costs Θ(1 + α) and a successful one about 1 + α/2 comparisons. Keep α bounded by a constant, and every operation is <b>O(1) expected</b>.</p>
      <p>The worst case is still Θ(n): if every key hashes to one bucket, the table is a linked list. Chaining tolerates α above 1; it just gets slower in proportion.</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: 'Searching a chain: a hit, then a miss',
  },
  {
    kicker: '3.3', title: 'Open addressing', sub: 'linear probing, and clustering',
    body: `
      <p class="lede">Under <b>open addressing</b>, every key lives in the array itself, one per slot. On a collision, the key <b>probes</b> other slots in a fixed sequence until it finds an empty one. Search follows the same sequence and stops at the key, or at an empty slot.</p>
      ${pre(M.PROBE)}
      <p><b>Linear probing</b> tries h(k), h(k) + 1, h(k) + 2, … (mod m). Inserting ${list(M.LP_KEYS)} with h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → slot ${p.at}${p.probes > 1 ? ` (${p.probes} probes)` : ''}`).join(', ')}.</p>
      <p>The keys formed one unbroken run: 42, 12 and 32 all hashed to slot 2 and spread into 3 and 4, then 15 and 25 hashed to 5 and the run grew through slot ${M.LP_CLUSTER[1]}. Any new key that hashes anywhere from ${M.LP_CLUSTER[0]} to ${M.LP_CLUSTER[1]} now probes to slot ${M.LP_CLUSTER[1] + 1}: up to ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} probes. Occupied runs like this, <b>primary clusters</b>, are more likely to be hit the longer they get, so they grow and merge, and long runs mean long probe sequences.</p>
      <p><b>Quadratic probing</b> (h + 1², h + 2², …) and <b>double hashing</b> (h₁(k) + i·h₂(k)) jump instead, which breaks up clusters. Linear probing remains popular anyway: consecutive slots are cache-friendly, and with α kept low it is very fast. Open addressing needs α &lt; 1: the table cannot hold more keys than slots.</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: 'Linear probing builds a cluster',
  },
  {
    kicker: '3.4', title: 'Deleting with tombstones', sub: 'an empty slot ends a search',
    body: `
      <p class="lede">Deleting from an open-addressed table cannot simply empty the slot, because an empty slot is what tells a search to stop.</p>
      <p>In the table from 3.3, ${M.DEL_FIND} was placed at slot ${M.WITH_TOMB.at} after probing ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Delete ${M.DEL_KEY} (slot ${M.LP.T.indexOf(M.DEL_KEY)}) by emptying its slot, and a search for ${M.DEL_FIND} checks slot ${M.WITHOUT.seen[0]}, finds slot ${M.LP.T.indexOf(M.DEL_KEY)} empty, and wrongly reports ${M.DEL_FIND} absent.</p>
      <p>Instead the slot gets a <b>tombstone</b>, a marker meaning “deleted”. Searches treat it as occupied and keep probing (finding ${M.DEL_FIND} after ${M.WITH_TOMB.probes} probes); inserts may reuse it.</p>
      <p>Tombstones accumulate and lengthen searches, so tables count them toward the load and clear them all when they rebuild (3.5). Linear probing also allows deleting with no tombstones, by moving later keys of the cluster back into the gap; and chaining avoids the problem, since deleting from a chain is an ordinary list deletion.</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: 'A tombstone keeps the probe path intact',
  },
  {
    kicker: '3.5', title: 'Resizing', sub: 'keep α bounded by growing m',
    body: `
      <p class="lede">The expected O(1) cost holds only while α stays below a constant. As keys are added, the table <b>resizes</b>: it allocates about twice as many buckets and <b>rehashes</b> every key, since h(k) depends on m.</p>
      <p>The figure inserts ${list(M.RS_KEYS)} into ${M.RS_M} buckets, resizing before α would pass ${M.RS_MAX}. The fourth key would make α = 4/${M.RS_M} = 1, so the table first doubles to ${M.RS.m}, and the old keys move: ${M.RS_KEYS.slice(0, 3).map(k => `${k} from bucket ${k % M.RS_M} to ${k % M.RS.m}`).join(', ')}.</p>
      <p>A resize costs Θ(n), but doubling makes it rare, and the same argument as for dynamic arrays (1.7) gives <b>O(1) amortized</b> per insert. Java’s HashMap doubles past α = 0.75; CPython’s dict resizes when it is two-thirds full. Tables may also shrink when many keys are deleted.</p>
      <p>Because keys move, a hash table has no meaningful order: iterating over one visits keys in whatever order their buckets happen to fall. (Python’s dict keeps insertion order with a separate array.)</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: 'Doubling and rehashing',
  },
  {
    kicker: '3.6', title: 'How full is too full', sub: 'expected probes against α',
    body: `
      <p class="lede">The expected cost of an operation depends on the load factor α, not on n. Assuming a uniform hash function, the expected number of probes is:</p>
      <table class="data"><tr><th></th><th>successful search</th><th>unsuccessful search, insert</th></tr>
        <tr><td>chaining</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>linear probing</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(The linear-probing formulas are Knuth’s, from 1963.) At a few loads:</p>
      ${costTable}
      <p>Chaining degrades gently and linearly. Linear probing is excellent at low load and falls apart as α nears 1: at α = ${M.COST_A[2]} a miss averages ${f2(M.COST[2].f(M.COST_A[2]))} probes. That is why open-addressed tables resize at a lower α than chained ones.</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: 'Probes against the load factor',
  },
  {
    kicker: '3.7', title: 'Collisions come early', sub: 'the birthday problem',
    body: `
      <p class="lede">How many keys until two collide? With n keys hashed uniformly into m buckets, the chance that all land in different buckets is</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>With m = ${M.BDAY_M} (the birthdays in a year), a collision becomes more likely than not at n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. At n = 50 it is ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. The first collision comes, on average, after about √(πm/2) keys: ${M.meanFirst(M.BDAY_M).toFixed(1)} for m = ${M.BDAY_M}.</p>
      <p>So collisions are not a sign of a bad hash function; with √m keys they are expected. A table must handle them, by chaining or probing, from the start.</p>
      <p>Hash tables are the default for <b>sets</b> (is x present?) and <b>maps</b> (the value stored under key x): counting word frequencies, caching results, removing duplicates, looking up records by ID. What they cannot do cheaply is anything about <b>order</b>: the smallest key, the next key after x, every key in a range. That is the job of the search trees in Chapter 4.</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: 'The birthday problem',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} buckets. A key goes to bucket k mod ${M.CH_M}; keys that collide share the bucket’s chain.`, facts: nowFacts('cover') },
  shChars: { text: 'The characters of the string, each replaced by its code.', facts: nowFacts('string') },
  shH: { text: 'The running hash: multiply by 31, add the next code. At the end, mod m picks the bucket.', facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} buckets, a prime number of them.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: 'Chained buckets. A search computes the bucket, then walks only that chain.', facts: nowFacts('chain') },
  chQ: { text: 'The key being searched for.', facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `found after ${q.probes} probes` : `absent after ${q.probes} probes`]) },
  lpTable: { text: `Linear probing in ${M.LP_M} slots: a key that finds its slot taken tries the next one.`, facts: nowFacts('probe') },
  tbTable: { text: 'The deleted key’s slot holds a tombstone, so searches whose path crosses it carry on.', facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: home slot ${M.DEL_FIND % M.LP_M}, stored at ${M.WITH_TOMB.at}.`, facts: () => [['with a tombstone', `found, ${M.WITH_TOMB.probes} probes`], ['with the slot emptied', `wrongly absent after ${M.WITHOUT.seen.length} probes`]] },
  rsOld: { text: `The table at m = ${M.RS_M}. One more key would push α past ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ['max α', M.RS_MAX]] },
  rsNew: { text: `The table at m = ${M.RS.m}: each key rehashed with the new m.`, facts: nowFacts('resize') },
  cbBoard: { text: 'Expected probes per search, as a function of α. Blue: chaining. Red: linear probing. Thick: unsuccessful; thin: successful.', facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: 'The load factor: keys per slot.', facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `The chance that n keys in ${M.BDAY_M} buckets include at least one collision. It passes one half at n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ['n = 50', (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: 'The number of keys hashed so far.', facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
