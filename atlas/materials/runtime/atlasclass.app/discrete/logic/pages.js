// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Logic', sub: 'statements that are true or false, and how they combine',
    body: `
      <p class="lede">Every proof, every program’s <code>if</code>, every database query rests on the same small machine: statements that are either true or false, joined by <i>and</i>, <i>or</i> and <i>not</i>.</p>
      <p>In the figure, <i>p</i> and <i>q</i> are two statements. Each can be true (T) or false (F), so there are 2 × 2 = ${M.ROWS2.length} cases. The top lamp shows <i>p</i> ∧ <i>q</i> (“<i>p</i> and <i>q</i>”), lit only when both are true. The bottom lamp shows <i>p</i> ∨ <i>q</i> (“<i>p</i> or <i>q</i>”), lit when at least one is.</p>
      <p>This is the same arithmetic a computer’s circuits do: two switches in series behave like <i>and</i>, two in parallel like <i>or</i>. George Boole wrote it down as algebra in 1854, and Claude Shannon showed in his 1937 master’s thesis that relay circuits obey it.</p>
      <p>This chapter builds the language of discrete mathematics: propositions and connectives (1.1), the conditional (1.2), equivalent statements (1.3), predicates and quantifiers (1.4), and the rules that make an argument valid (1.5). Chapter 2 uses them to write proofs.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: 'And and or',
  },
  {
    kicker: '1.1', title: 'Propositions and connectives', sub: 'not, and, or, exclusive or',
    body: `
      <p class="lede">A <b>proposition</b> is a declarative sentence that is either true or false, but not both.</p>
      ${tbl(['sentence', 'a proposition?'], M.STATEMENTS)}
      <p><b>Connectives</b> build compound propositions from simpler ones. Each is defined by its <b>truth table</b>, one row for every combination of truth values:</p>
      <ul>
        <li><b>negation</b> ¬<i>p</i>, “not <i>p</i>”: true exactly when <i>p</i> is false;</li>
        <li><b>conjunction</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> and <i>q</i>”: true only when both are true;</li>
        <li><b>disjunction</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> or <i>q</i>”: true when at least one is true (the <i>inclusive</i> or);</li>
        <li><b>exclusive or</b> <i>p</i> ⊕ <i>q</i>: true when exactly one is true.</li>
      </ul>
      ${truth(M.COLS)}
      <p>In everyday English “or” is often exclusive (“soup or salad”). In mathematics and in code (<code>||</code>), “or” is inclusive unless it says otherwise.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: 'A truth table, row by row',
  },
  {
    kicker: '1.2', title: 'The conditional', sub: 'if p, then q',
    body: `
      <p class="lede">The <b>conditional</b> <i>p</i> → <i>q</i> (“if <i>p</i>, then <i>q</i>”) is a promise. It is broken only when <i>p</i> is true and <i>q</i> is false.</p>
      <p>Take “If it rains, then the ground is wet.” Rain and a dry ground breaks the promise. If it does not rain, the promise was never tested, so the conditional counts as true whatever the ground does: it is <b>vacuously true</b>. <i>p</i> is the <b>hypothesis</b>, <i>q</i> the <b>conclusion</b>.</p>
      ${truth(M.COND)}
      <p>Three relatives come from swapping and negating:</p>
      <ul>
        <li><b>converse</b> <i>q</i> → <i>p</i>: “if the ground is wet, it rained”;</li>
        <li><b>inverse</b> ¬<i>p</i> → ¬<i>q</i>: “if it does not rain, the ground is not wet”;</li>
        <li><b>contrapositive</b> ¬<i>q</i> → ¬<i>p</i>: “if the ground is not wet, it did not rain.”</li>
      </ul>
      <p>The table shows the contrapositive has the same column as the conditional, so they always agree. The converse does not: a sprinkler can wet the ground. (The converse and inverse agree with each other, being each other’s contrapositive.)</p>
      <p>The <b>biconditional</b> <i>p</i> ↔ <i>q</i>, “<i>p</i> if and only if <i>q</i>”, is (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): true exactly when <i>p</i> and <i>q</i> have the same truth value.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: 'Conditional and contrapositive',
  },
  {
    kicker: '1.3', title: 'Logical equivalence', sub: 'different words, same truth table',
    body: `
      <p class="lede">Two compound propositions are <b>logically equivalent</b>, written ≡, when they have the same truth value in every row of the truth table.</p>
      <p><b>De Morgan’s laws</b> say how negation passes through <i>and</i> and <i>or</i>: it flips each one.</p>
      ${truth(M.DEM)}
      <p>So ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, and ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. “Not (hungry and tired)” means “not hungry, or not tired.” In code, <code>!(a &amp;&amp; b)</code> is <code>!a || !b</code>.</p>
      <p>A compound proposition that is true in every row is a <b>tautology</b>; false in every row, a <b>contradiction</b>; otherwise a <b>contingency</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>A truth table on <i>n</i> variables has 2<sup><i>n</i></sup> rows, because each variable doubles the cases:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>That doubling is why tables stop being practical quickly, and why equivalences are used to rewrite statements step by step instead (much as algebra rewrites expressions). Two more: the <b>distributive law</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), and the conditional as an <i>or</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: 'De Morgan’s laws',
  },
  {
    kicker: '1.4', title: 'Predicates and quantifiers', sub: 'for all, there exists',
    body: `
      <p class="lede">“<i>x</i> is prime” is not a proposition: its truth depends on <i>x</i>. It is a <b>predicate</b> <i>Q</i>(<i>x</i>), which becomes a proposition once <i>x</i> is chosen from a <b>domain</b>.</p>
      <p>Quantifiers turn a predicate into a proposition about the whole domain:</p>
      <ul>
        <li>the <b>universal quantifier</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “for all <i>x</i>, <i>P</i>(<i>x</i>)”: true when every element satisfies <i>P</i>;</li>
        <li>the <b>existential quantifier</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “there exists an <i>x</i> with <i>P</i>(<i>x</i>)”: true when at least one does.</li>
      </ul>
      <p>In the figure the domain is {${M.DOMAIN.join(', ')}}. Every element satisfies <i>x</i>² ≥ <i>x</i>, so ∀<i>x</i> <i>P</i>(<i>x</i>) is true. The primes in the domain are ${M.PRIMES_IN.join(', ')}, so ∃<i>x</i> <i>Q</i>(<i>x</i>) is true, with <b>witness</b> ${M.witness(M.PREDS[1][1])}. But ∀<i>x</i> <i>Q</i>(<i>x</i>) is false: ${M.counter(M.PREDS[1][1])} is not prime, a <b>counterexample</b>.</p>
      <p>One counterexample disproves a universal claim. One witness proves an existential one. To prove a universal claim on an infinite domain you need an argument, not examples: that is Chapter 2.</p>
      <p><b>Negating a quantifier</b> flips it and pushes the negation inside (De Morgan’s laws for quantifiers):</p>
      ${tbl(['statement', 'its negation'], [['∀<i>x</i> <i>P</i>(<i>x</i>)', '∃<i>x</i> ¬<i>P</i>(<i>x</i>)'], ['∃<i>x</i> <i>P</i>(<i>x</i>)', '∀<i>x</i> ¬<i>P</i>(<i>x</i>)']])}
      <p>“Not every student passed” means “some student did not pass.” <b>Order matters</b> with two quantifiers: over the integers, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) is true (every number has a bigger one), but ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) is false (no number is bigger than all of them).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: 'Testing a predicate on a domain',
  },
  {
    kicker: '1.5', title: 'Rules of inference', sub: 'valid arguments, and one famous fallacy',
    body: `
      <p class="lede">An <b>argument</b> is a list of premises and a conclusion. It is <b>valid</b> when the conclusion must be true whenever all the premises are, that is, when no row of the truth table makes every premise true and the conclusion false.</p>
      <p>Valid patterns are called <b>rules of inference</b>. The figure checks each one against its truth table:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : '<b>no</b>']))}
      <p><b>Modus ponens</b>: “If it rains, the ground is wet. It rains. So the ground is wet.” <b>Modus tollens</b>: “The ground is not wet, so it did not rain.” <b>Disjunctive syllogism</b>: “It is <i>p</i> or <i>q</i>, and not <i>p</i>, so <i>q</i>.” Chaining conditionals is valid too (<b>hypothetical syllogism</b>): from <i>p</i> → <i>q</i> and <i>q</i> → <i>r</i>, conclude <i>p</i> → <i>r</i>; all 8 rows of its table agree.</p>
      <p><b>Affirming the consequent</b> is the classic fallacy: “If it rains, the ground is wet. The ground is wet. So it rained.” The row <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (a sprinkler, no rain) makes both premises true and the conclusion false. Its twin, <b>denying the antecedent</b> (from <i>p</i> → <i>q</i> and ¬<i>p</i>, concluding ¬<i>q</i>), fails on the same row.</p>
      <p>Validity is about form, not content. A valid argument with a false premise can reach a false conclusion; an argument that is valid <i>and</i> has true premises is <b>sound</b>.</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: 'Checking an argument',
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: 'Two statements, p and q. Each is either true or false, so together they have four cases.', facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: 'And (∧) is true only when both inputs are; or (∨) when at least one is. In circuits: switches in series and in parallel.', facts: () => [['∧ true in', '1 row of 4'], ['∨ true in', '3 rows of 4']] },
  lamps: { text: 'The compound statements p ∧ q and p ∨ q, lit red when true.', facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [['p ∧ q', TV(M.AND(p, q))], ['p ∨ q', TV(M.OR(p, q))]]; } },
  tableTable: { text: 'A truth table: one row for each combination of truth values of p and q, one column for each compound proposition.', facts: () => [['rows', M.ROWS2.length], ['⊕ true when', 'exactly one is true']] },
  tableRow: { text: 'The row being read: one assignment of truth values to p and q.', facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: 'The conditional p → q is false only when p is true and q is false. Its contrapositive ¬q → ¬p has the same column; its converse does not.', facts: () => [['false row', `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ['≡ contrapositive', M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ['≡ converse', M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: 'The row being read.', facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: 'De Morgan’s laws: negation flips and into or, and or into and. Matching columns mean equivalent statements.', facts: () => [['¬(p ∧ q)', '≡ ¬p ∨ ¬q'], ['¬(p ∨ q)', '≡ ¬p ∧ ¬q']] },
  equivRow: { text: 'The row being read.', facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `The domain {${M.DOMAIN.join(', ')}}, tested against two predicates. Blue satisfies the predicate; red is the first counterexample.`, facts: () => [['∀x P(x)', TV(M.forall(M.PREDS[0][1]))], ['∃x Q(x)', TV(M.exists(M.PREDS[1][1]))], ['∀x Q(x)', TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: 'Each element tested in turn. A universal claim needs all of them; one failure disproves it.', facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: 'Premises above the line, the conclusion below. Blue: the rule is valid. Red: a fallacy.', facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: 'The validity check: look at every row where all the premises are true. If the conclusion is true in each, the argument is valid.', facts: () => [['rules checked', M.RULES.length]] },
};
