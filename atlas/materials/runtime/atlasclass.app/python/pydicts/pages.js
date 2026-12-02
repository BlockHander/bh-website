// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Dictionaries, sets and files', sub: 'looking things up by key',
    body: `
      <p class="lede">A <b>dictionary</b> (<code>dict</code>) stores <b>key–value pairs</b>: give it a key and it gives back the value. Where a list is indexed by position, a dictionary is indexed by anything that can be a key, such as a word.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>Counting words is the classic use. <code>counts.get(w, 0)</code> looks up <code>w</code>, giving 0 if it isn’t there yet, and <code>counts[w] = … + 1</code> stores the new count under that key. The figure grows the dictionary pass by pass:</p>
      ${tbl(['w', 'counts afterward'], countRows)}
      <p>The second <code>"the"</code> finds its key already there, so its count goes up to 2 instead of making a new pair. A dictionary’s keys are unique.</p>
      <p>A dictionary finds a key in about the same time however many pairs it holds, where searching a list gets slower as the list grows. The next page shows how.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: 'Counting words',
  },
  {
    kicker: '5.1', title: 'Hashing', sub: 'how a dictionary finds a key',
    body: `
      <p class="lede">A dictionary keeps its pairs in a <b>hash table</b>, a row of slots. To store or find a key, Python computes the key’s <b>hash</b>, a number, and uses it to pick a slot, so it can go straight there instead of searching.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>The figure uses a table of ${M.SLOTS} slots and the simplest rule: slot = hash % ${M.SLOTS}. For a small int the hash is the int itself (<code>hash(12)</code> is ${h12}, <code>hash(-3)</code> is ${hm3}), so 12 goes to slot ${mods[0]}. But 20 % ${M.SLOTS} is ${mods[1]} too: a <b>collision</b>. The figure moves 20 on to the next free slot, ${M.PLACED[1].slot}, and then 5 finds its slot ${mods[2]} taken and moves on to ${M.PLACED[2].slot}.</p>
      <p>Looking up <code>colors[${M.LOOK}]</code> retraces the same path: hash, go to slot ${M.PLACED[2].home}, find a different key there, step on, and find ${M.LOOK}. With few collisions, that is a step or two whatever the table’s size.</p>
      <p>This is a simplified picture. Python’s real table jumps to a scrambled sequence of slots rather than the next one, and grows (rehashing every key) when it is two-thirds full, so collisions stay rare. Strings have hashes too, computed from their characters.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: 'Keys finding their slots',
  },
  {
    kicker: '5.2', title: 'Using a dictionary', sub: 'look up, add, change, remove',
    body: `
      <p class="lede"><code>d[key]</code> gets a value; <code>d[key] = value</code> adds a pair, or replaces the value if the key is already there; <code>del d[key]</code> removes one.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', 'ages afterward'], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> changes Bo’s value; it doesn’t add a second <code>"Bo"</code>. Asking for a key that isn’t there with square brackets raises a <code>KeyError</code>, as the last line does.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> gives the default instead of an error, and plain <code>get(key)</code> gives None. <code>setdefault</code> adds the pair only if the key is missing. <code>key in d</code> tests for a key, not a value.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: 'Pairs added, changed, removed',
  },
  {
    kicker: '5.3', title: 'Looping over a dictionary', sub: 'keys, values and items',
    body: `
      <p class="lede">A <code>for</code> loop over a dictionary gives its keys. <code>d.values()</code> gives the values, and <code>d.items()</code> gives each pair as a tuple, which the loop can unpack.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>The loop unpacks each pair into <code>item</code> and <code>n</code>, and collects the items with none left. <code>sum(stock.values())</code> adds the values: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Since Python 3.7, a dictionary keeps its keys in the order they were added, so “b” comes before “a”. <code>sorted(d)</code> gives the keys sorted. Don’t add or remove keys while looping over a dictionary: Python raises a <code>RuntimeError</code>. Loop over <code>list(d)</code> instead.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: 'Each pair, unpacked',
  },
  {
    kicker: '5.4', title: 'Sets', sub: 'unique items, no order',
    body: `
      <p class="lede">A <b>set</b> holds items with no repeats and no order: a dictionary of keys with no values. Testing <code>x in s</code> is fast, by hashing, as for a dictionary’s keys.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [['<code>a &amp; b</code>', 'the items in both (intersection)'], ['<code>a | b</code>', 'the items in either (union)'], ['<code>a - b</code>', 'the items in a but not b (difference)'], ['<code>a &lt;= b</code>', 'True if every item of a is in b (subset)']])}
      <p><code>set([3, 1, 3, 2])</code> drops the repeated 3. The figure draws each set as a row of items with no index numbers, since a set has no positions: <code>a[0]</code> is a <code>TypeError</code>.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>A set is the quick way to find the distinct items: “banana” has ${so[0].split(' ')[0]} different letters. An empty set is <code>set()</code>, because <code>{}</code> is an empty dictionary.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: 'Both, either, only one',
  },
  {
    kicker: '5.5', title: 'What can be a key', sub: 'hashable values',
    body: `
      <p class="lede">A key must be <b>hashable</b>: its hash must never change, or the dictionary would look in the wrong slot. Values that can’t change, such as ints, strings and tuples of them, are hashable. Lists, dictionaries and sets are not.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>A tuple of coordinates makes a good key for a grid square. A list in its place raises a <code>TypeError</code>: the list could change after it was stored, and its hash with it.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>Equal values have equal hashes, so a key can be looked up with any value equal to it, not just the same object. Values have no such rule: a dictionary’s values can be anything, lists included.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: 'Tuples as keys',
  },
  {
    kicker: '5.6', title: 'Nested data', sub: 'lists of dictionaries',
    body: `
      <p class="lede">Real data nests: a list of records, each a dictionary of fields. Index step by step, from the outside in.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> and <code>people[0]</code> refer to the same dictionary, the first record, and <code>people[0]["name"]</code> is its name. The loop takes each record in turn and adds its <code>"born"</code> field, and <code>//</code> gives the whole-number average, ${recAvg}.</p>
      <p>The figure draws the list, which refers to ${val(T.records, 'people').split('{').length - 1} dictionaries, each of which refers to its values: the same frames-and-arrows picture as ever, one level deeper. JSON, the format most web data comes in, maps straight onto lists and dictionaries like these (Python’s <code>json</code> module reads and writes it).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: 'A list of records',
  },
  {
    kicker: '5.7', title: 'Reading and writing files', sub: 'with open',
    body: `
      <p class="lede"><code>open(name)</code> opens a text file, and a <code>for</code> loop over the file gives its lines one at a time, each ending in a newline. <code>with</code> closes the file when its block ends, even after an error.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>The file <code>scores.txt</code> holds ${M.FILE.length} lines of a name and a score. Each line is stripped of its newline, split at the comma and unpacked; <code>int</code> turns the score text into a number. The total goes ${totals.join(', ')}.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>Mode <code>"w"</code> opens a file for writing, replacing what was in it (<code>"a"</code> adds to the end). <code>write</code> doesn’t add a newline, so write <code>\\n</code> yourself. <code>read()</code> gives the whole file as one string.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Opening a file that isn’t there raises a <code>FileNotFoundError</code> (Chapter 6 shows how to catch it). A relative name like <code>"scores.txt"</code> is looked for in the folder the program runs from.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: 'A file, line by line',
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `A hash table of ${M.SLOTS} slots. A key goes to slot hash(key) % ${M.SLOTS}; if that slot holds another key, it moves on (here, to the next slot). Finding a key retraces the same path.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (slot ${P.home} was taken)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: 'The key being stored or looked up. Its hash, a number computed from its value, picks where to look first.', facts: s => [['key', ha(s).P.key], ['hash % 8', ha(s).P.home], ['lands in', `slot ${ha(s).P.slot}`]] },
  file: { text: `The file the program reads, ${M.FILE.length} lines of text. A for loop over an open file takes one line per pass.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
