// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Sets, functions and relations', sub: 'the nouns of mathematics',
    body: `
      <p class="lede">A <b>set</b> is a collection of distinct objects, its <b>elements</b>. Almost every object in mathematics, from a number system to a graph to a database table, is built out of sets.</p>
      <p>In the figure the <b>universe</b> is <i>U</i> = ${set([1, 2, '…', 12])}. Set <i>A</i> holds the multiples of 2 and set <i>B</i> the multiples of 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Each number drops into its region. ${M.INTER.join(' and ')} are in both, because they are multiples of 6. Four numbers, ${set(M.members(M.OPS[3][2]))}, are in neither. A drawing like this is a <b>Venn diagram</b>.</p>
      <p>Notation: ${t('x \\in A')} means <i>x</i> is an element of <i>A</i>; ${t('A \\subseteq B')} means every element of <i>A</i> is in <i>B</i>; ${t('|A|')} is the number of elements (here ${t(`|A| = ${M.A.length}`)}); ∅ is the <b>empty set</b>. Order and repetition do not matter: {1, 2} = {2, 1, 1}.</p>
      <p>This chapter covers operations on sets (3.1), functions (3.2), the sizes of infinite sets (3.3), and relations, with equivalence relations (3.4) and partial orders (3.5).</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: 'Multiples of 2 and of 3',
  },
  {
    kicker: '3.1', title: 'Set operations', sub: 'union, intersection, difference, complement',
    body: `
      <p class="lede">Sets combine much as propositions do (Chapter 1), with <i>or</i>, <i>and</i> and <i>not</i> becoming union, intersection and complement.</p>
      ${tbl(['operation', 'members', 'here'], [
        ['union <i>A</i> ∪ <i>B</i>', 'in <i>A</i> or <i>B</i> (or both)', set(M.UNION)],
        ['intersection <i>A</i> ∩ <i>B</i>', 'in both', set(M.INTER)],
        ['difference <i>A</i> − <i>B</i>', 'in <i>A</i> but not <i>B</i>', set(M.members(M.OPS[2][2]))],
        ['complement <i>A</i>ᶜ', 'in <i>U</i> but not <i>A</i>', set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Counting a union.</b> Adding |<i>A</i>| and |<i>B</i>| counts the intersection twice, so subtract it once:</p>
      <div class="eq">${tex('|A \\cup B| = |A| + |B| - |A \\cap B|')}</div>
      <p>Here ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. This is the simplest case of <b>inclusion–exclusion</b> (Chapter 4).</p>
      <p>De Morgan’s laws hold for sets too: ${t('(A \\cup B)^c = A^c \\cap B^c')}. In the figure, the complement of the union is ${set(M.members(M.OPS[3][2]))}: the numbers that are neither even nor multiples of 3.</p>
      <p>Two more constructions. The <b>power set</b> 𝒫(<i>S</i>) is the set of all subsets of <i>S</i>; a set of <i>n</i> elements has ${t('2^n')} subsets, because each element is in or out (for {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). The <b>Cartesian product</b> ${t('A \\times B')} is the set of ordered pairs (<i>a</i>, <i>b</i>), and ${t('|A \\times B| = |A| \\cdot |B|')}: here ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} pairs.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: 'Four operations',
  },
  {
    kicker: '3.2', title: 'Functions', sub: 'one-to-one, onto, and both',
    body: `
      <p class="lede">A <b>function</b> ${t('f: X \\to Y')} assigns to each element of the <b>domain</b> <i>X</i> exactly one element of the <b>codomain</b> <i>Y</i>. Every element of <i>X</i> has one arrow out; an element of <i>Y</i> may get any number of arrows in.</p>
      <ul>
        <li><b>One-to-one</b> (injective): no two elements of <i>X</i> go to the same place. ${t('f(a) = f(b) \\Rightarrow a = b')}.</li>
        <li><b>Onto</b> (surjective): every element of <i>Y</i> is hit. The set of values hit is the <b>range</b>.</li>
        <li>A <b>bijection</b> is both: a perfect pairing. Only a bijection has an <b>inverse</b> ${t('f^{-1}')}, which runs the arrows backward.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>The figure cycles through four. Red marks a codomain element that is hit twice (not one-to-one) or never (not onto).</p>
      <p>On finite sets, counting decides a lot: a one-to-one function needs ${t('|X| \\le |Y|')}, an onto one needs ${t('|X| \\ge |Y|')}, and a bijection needs ${t('|X| = |Y|')}. The first fact, turned around, is the pigeonhole principle (Chapter 4).</p>
      <p>The <b>composition</b> ${t('g \\circ f')} applies <i>f</i> first, then <i>g</i>: ${t('(g \\circ f)(x) = g(f(x))')}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: 'Four functions',
  },
  {
    kicker: '3.3', title: 'Cardinality and infinity', sub: 'some infinite sets are bigger than others',
    body: `
      <p class="lede">Two sets have the same <b>cardinality</b> when there is a bijection between them. For finite sets that just means the same number of elements. For infinite sets it leads somewhere surprising.</p>
      <p>A set is <b>countable</b> if it is finite or has the cardinality of the natural numbers ℕ = {0, 1, 2, …}: its elements can be listed as a first, second, third, …</p>
      <p>The integers ℤ are countable, even though they seem twice as many: list them as ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Every integer appears exactly once, so this is a bijection ℕ → ℤ. The positive rationals are countable too (list the fractions by the sum of numerator and denominator).</p>
      <p><b>Cantor’s diagonal argument</b> (1891) shows the infinite binary sequences are <b>not</b> countable. Suppose a list held all of them. Build a new sequence by flipping the diagonal: its digit <i>i</i> is the opposite of digit <i>i</i> of sequence <i>i</i>. In the figure the diagonal reads ${M.DIAG.join('')}…, so the new sequence starts ${M.FLIP}…</p>
      <p>The new sequence differs from sequence 1 in digit 1, from sequence 2 in digit 2, and so on: it is on no row of the list. So no list contains them all.</p>
      <p>Binary sequences behave like the real numbers between 0 and 1 (their binary expansions), so the <b>real numbers are uncountable</b>: a strictly bigger infinity than ℕ.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: 'The diagonal, flipped',
  },
  {
    kicker: '3.4', title: 'Relations and equivalence', sub: 'reflexive, symmetric, transitive',
    body: `
      <p class="lede">A <b>relation</b> <i>R</i> on a set <i>A</i> is a set of ordered pairs from ${t('A \\times A')}; write ${t('a \\mathrel{R} b')} when (<i>a</i>, <i>b</i>) is in it. “Is less than”, “divides” and “has the same birthday as” are relations.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', '<i>a R a</i> for every <i>a</i>'],
        ['symmetric', 'if <i>a R b</i> then <i>b R a</i>'],
        ['antisymmetric', 'if <i>a R b</i> and <i>b R a</i> then <i>a</i> = <i>b</i>'],
        ['transitive', 'if <i>a R b</i> and <i>b R c</i> then <i>a R c</i>'],
      ])}
      <p>An <b>equivalence relation</b> is reflexive, symmetric and transitive: it behaves like “is the same as, in some respect.” Its <b>equivalence classes</b> split the set into non-overlapping pieces, a <b>partition</b>.</p>
      <p>In the figure, <i>a</i> ~ <i>b</i> when <i>a</i> − <i>b</i> is a multiple of ${M.MOD} (the numbers have the same remainder on division by ${M.MOD}). Checked over {0, …, 11}: reflexive ${yes(M.REFLEXIVE)}, symmetric ${yes(M.SYMMETRIC)}, transitive ${yes(M.TRANSITIVE)}. The ${M.MOD} classes are</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Every number lands in exactly one class. This relation, congruence mod <i>n</i>, is the foundation of Chapter 5.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: 'Classes mod 3',
  },
  {
    kicker: '3.5', title: 'Partial orders', sub: 'divisibility, and the Hasse diagram',
    body: `
      <p class="lede">A <b>partial order</b> is a relation that is reflexive, <b>antisymmetric</b> and transitive. It orders things, but not necessarily all of them.</p>
      <p>“Divides” on the positive integers is one: <i>a</i> | <i>a</i>; if <i>a</i> | <i>b</i> and <i>b</i> | <i>a</i> then <i>a</i> = <i>b</i>; and if <i>a</i> | <i>b</i> and <i>b</i> | <i>c</i> then <i>a</i> | <i>c</i>.</p>
      <p>A <b>Hasse diagram</b> draws a partial order compactly: each element is a dot, and an edge goes up from <i>a</i> to <i>b</i> when <i>a</i> is below <i>b</i> with nothing in between. Loops (reflexivity) and shortcuts (transitivity) are left out, since they can be read off. The figure shows the divisors of ${M.TOP}, ${set(M.DIVS)}, with ${M.COVERS.length} edges: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Two elements are <b>comparable</b> if one is below the other. Here ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} are not: neither divides the other. That is what makes the order <i>partial</i>. A <b>chain</b> is a set of pairwise comparable elements, like ${M.CHAINS[0].join(' | ')} and ${M.CHAINS[1].join(' | ')}, climbed in the figure.</p>
      <p>A <b>total order</b> makes every pair comparable, like ≤ on the integers. Partial orders model prerequisites: a task can start once everything below it is done, and a <b>topological sort</b> lists the elements in an order that respects them all.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: 'Divisors of 12',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Set A: the multiples of 2 in U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Set B: the multiples of 3 in U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: 'The twelve elements of U, each placed in its region: A only, both, B only, or neither.', facts: () => [['in both', set(M.INTER)], ['in neither', set(M.members(M.OPS[3][2]))]] },
  opsA: { text: 'Set A: the multiples of 2.', facts: () => [['|A|', M.A.length]] },
  opsB: { text: 'Set B: the multiples of 3.', facts: () => [['|B|', M.B.length]] },
  result: { text: 'The members of the operation shown, raised and lit.', facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: 'The domain: every element has exactly one arrow out.', facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: 'The codomain. Red: hit more than once, or not at all.', facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: 'The function’s arrows.', facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: 'A supposed list of all infinite binary sequences (the first six digits of the first six shown). The diagonal is lit red.', facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: 'The diagonal with every digit flipped: it differs from sequence i in digit i, so it is not on the list.', facts: () => [['new sequence', M.FLIP + '…']] },
  classes: { text: `The equivalence classes of congruence mod ${M.MOD}: the numbers with remainder 0, 1 and 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: 'The numbers 0 to 11, each dropped into its one class.', facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `The Hasse diagram of the divisors of ${M.TOP} under divisibility: up an edge means “divides”.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: 'A chain: a set of elements every two of which are comparable.', facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
