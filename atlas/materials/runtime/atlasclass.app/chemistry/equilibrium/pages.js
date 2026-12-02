// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = 'H<sub>2</sub>', I2 = 'I<sub>2</sub>', N2O4 = 'N<sub>2</sub>O<sub>4</sub>', NO2 = 'NO<sub>2</sub>', AG = 'Ag<sup>+</sup>', CL = 'Cl<sup>−</sup>';
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Equilibrium', sub: 'forward and back, balanced',
    body: `
      <p class="lede">Many reactions do not run to completion. They run both ways at once, and settle where the two directions keep pace: a <b>chemical equilibrium</b>.</p>
      <p>The box holds ${AB.N} molecules that start as A (blue). A turns into B (red), and B turns back into A: A ⇌ B. At first only the forward reaction can happen. As B builds up, the reverse reaction speeds up, until A becomes B exactly as often as B becomes A.</p>
      <p>From then on the counts barely move, about ${AB.N * AE} A to ${AB.N * BE} B, yet single molecules still flip. Nothing looks different from outside, but the reactions have not stopped.</p>
      <p>This chapter describes equilibrium, measures it with <i>Q</i> and <i>K</i>, calculates equilibrium amounts, predicts how an equilibrium answers a disturbance, and applies the same ideas to salts dissolving in water.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: 'A ⇌ B in a closed box',
  },
  {
    kicker: '7.1', title: 'Equilibrium is dynamic', sub: 'equal rates, constant amounts',
    body: `
      <p class="lede">A reversible process reaches <b>equilibrium</b> when its forward and reverse rates are equal. The amounts then stay constant, though both processes go on.</p>
      <p>Water in a sealed bottle evaporates and condenses; a salt in a saturated solution dissolves and precipitates; a gas over a liquid dissolves and escapes. Each reaches a steady state only in a closed system, where nothing can leave.</p>
      <p>In the figure, A ⇌ B goes forward at rate <i>k</i><sub>f</sub>[A] and back at rate <i>k</i><sub>r</sub>[B], with</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>At <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M and [B] = 0: the forward rate is ${f(M.rateF(AB.total), 3)} M/s and the reverse rate 0. As A is used up the forward rate falls; as B builds up the reverse rate rises. They meet at ${f(M.RATE_EQ, 3)} M/s, with [A] = ${f(AE)} M and [B] = ${f(BE)} M.</p>
      <p>Equal <i>rates</i>, not equal <i>concentrations</i>: here there is three times as much B as A. At equilibrium every reactant and product is present, and observable properties (color, pressure, mass of solid) no longer change.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: 'The rates meet, the concentrations level',
  },
  {
    kicker: '7.2', title: 'Which way a reaction runs', sub: 'the faster direction wins, until the rates match',
    body: `
      <p class="lede">If the forward rate is greater than the reverse rate, reactants are converted to products overall. If the reverse rate is greater, products are converted to reactants. If they are equal, there is no net change: the system is at equilibrium.</p>
      <p>The figure runs the same reaction twice, from opposite sides:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>forward rate</th><th>reverse rate</th><th>net change</th></tr>
        <tr><td>run 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>run 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>Rates are in M/s. Run 1 makes B, run 2 makes A, and both end at [A] = ${f(AE)} M and [B] = ${f(BE)} M. The same equilibrium is reached from either direction, so long as the same atoms are in the same volume at the same temperature.</p>
      <p>On a concentration–time graph, equilibrium is where every curve has gone flat. The curves need not meet: a crossing only marks the moment two concentrations happen to be equal.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: 'Two runs, one equilibrium',
  },
  {
    kicker: '7.3', title: 'The reaction quotient and K', sub: 'where a mixture stands, and where it is going',
    body: `
      <p class="lede">For a reaction <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, the <b>reaction quotient</b> is products over reactants, each raised to its coefficient:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> can be worked out at any moment. At equilibrium it takes a fixed value, the <b>equilibrium constant</b> <i>K</i>, which depends only on the reaction and the temperature. For gases, partial pressures give <i>Q</i><sub>p</sub> and <i>K</i><sub>p</sub>.</p>
      <p><b>Pure solids and pure liquids are left out</b>, and so is water as the solvent: their concentrations do not change. For CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] and <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>Comparing <i>Q</i> with <i>K</i> tells which way a mixture goes:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>too few products: net forward</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>too many products: net reverse</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>at equilibrium: no net change</td></tr>
      </table>
      <p>In the figure (a log scale), run 1 starts at <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} and rises; run 2 starts at ${f(M.Qab(S2), 0)} and falls. Both stop at <i>K</i> = [B]/[A] = ${M.K_AB}. Values of <i>K</i> are written without units.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: 'Q moves to K',
  },
  {
    kicker: '7.4', title: 'Calculating K', sub: 'from amounts measured at equilibrium',
    body: `
      <p class="lede">Measure every concentration (or partial pressure) once the system is at equilibrium, put them into the expression, and the result is <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) at 430 °C, three experiments with different starts (M):</p>
      <table class="data">
        <tr><th></th><th>start [${H2}], [${I2}], [HI]</th><th>equilibrium [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>For experiment 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Every experiment gives the same <i>K</i>, to the precision of the data, whatever the starting amounts, even starting from HI alone. The figure's bars settle to these values.</p>
      <p><b>From pressures.</b> A flask of ${N2O4} and ${NO2} at equilibrium has <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm and <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, so <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: 'Three starts, one K',
  },
  {
    kicker: '7.5', title: 'The size of K', sub: 'which side is favored',
    body: `
      <p class="lede">A large <i>K</i> means products are favored at equilibrium; a small <i>K</i> means reactants are.</p>
      <p>For A ⇌ B, <i>K</i> = [B]/[A] is the ratio of molecules at equilibrium. Each box holds ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>The molecules keep trading places, one A for one B, so the ratio holds. Real values of <i>K</i> span far more:</p>
      <table class="data">
        <tr><th>reaction, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>When <i>K</i> ≫ 1 the reaction goes essentially to completion; when <i>K</i> ≪ 1 hardly any product forms.</p>
      <p><i>K</i> says nothing about speed. Hydrogen and oxygen can sit mixed for years; <i>K</i> tells only where they would end up.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: 'K = 9, 1 and 1/9',
  },
  {
    kicker: '7.6', title: 'Combining equilibria', sub: 'reverse, multiply, add',
    body: `
      <p class="lede">When reactions are reversed, scaled or added, their equilibrium constants change by three rules:</p>
      <table class="data">
        <tr><th>change to the equation</th><th>new <i>K</i></th></tr>
        <tr><td>reverse it</td><td>1/<i>K</i></td></tr>
        <tr><td>multiply every coefficient by <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>add two equations</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Each follows from the expression. Reversing turns the fraction upside down. Doubling the coefficients squares every term. Adding puts both fractions together, and the shared species cancels.</p>
      <p><b>Example.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>On the figure's log scale, adding reactions adds their arrows, reversing flips one, and doubling stacks a copy.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: 'K on a log scale',
  },
  {
    kicker: '7.7', title: 'Equilibrium concentrations', sub: 'the ICE table',
    body: `
      <p class="lede">Given <i>K</i> and the starting amounts, an <b>ICE table</b> (initial, change, equilibrium) finds the amounts at equilibrium.</p>
      <p>Experiment 1 of 7.4 starts with ${HX[0][0].toFixed(3)} M each of ${H2} and ${I2}. Let <i>x</i> M of ${H2} react; the coefficients set the changes:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>So [${H2}] = [${I2}] = ${p3(eh)} M and [HI] = ${p3(ec)} M, the values measured in 7.4.</p>
      <p><b>When <i>K</i> is small.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, from ${M.SMALL.n0.toFixed(2)} M ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Little reacts, so take ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. That is ${f(M.SMALL.pct, 1)}% of ${M.SMALL.n0.toFixed(2)}, small enough to trust (the exact answer is ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: 'Initial, change, equilibrium',
  },
  {
    kicker: '7.8', title: 'Picturing equilibrium', sub: 'counting particles',
    body: `
      <p class="lede">A particle diagram of a closed box can be read like data: count each kind of particle and compute <i>Q</i>.</p>
      <p>For A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Each concentration is a count divided by the volume. Two molecules on each side means the volumes cancel, so counts can go straight in:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', 'another mixture'][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>The middle box is at equilibrium: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Every box holds the same ${2 * M.PART.boxes[0][0]} A atoms and ${2 * M.PART.boxes[0][1]} B atoms, arranged differently.</p>
      <p>The left box (<i>Q</i> = 0 &lt; <i>K</i>) will make AB. The right box (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) will turn AB back into A<sub>2</sub> and B<sub>2</sub>, losing one AB pair at a time until it matches the middle.</p>
      <p>A diagram at equilibrium always shows reactant particles as well as product particles; how many of each reflects the size of <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: 'A₂ + B₂ ⇌ 2AB, counted',
  },
  {
    kicker: '7.9', title: 'Le Châtelier’s principle', sub: 'an equilibrium pushes back',
    body: `
      <p class="lede"><b>Le Châtelier’s principle</b>: if a system at equilibrium is disturbed, it shifts in the direction that partly undoes the disturbance.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) has Δ<i>H</i>° = +57.2 kJ/mol: the forward reaction is endothermic. ${NO2} is brown and ${N2O4} colorless, so each shift shows as a color change. The figure applies three stresses (M):</p>
      <table class="data">
        <tr><th>stress</th><th>shift</th><th>new [${N2O4}], [${NO2}]</th></tr>
        <tr><td>add ${NO2}</td><td>toward ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>halve the volume</td><td>toward fewer gas molecules: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>raise the temperature</td><td>the endothermic way: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>The added ${NO2} is only partly used up: [${NO2}] settles above where it started. Halving the volume doubles both concentrations, and the shift then removes part of the extra crowding.</p>
      <p>Other stresses:</p>
      <table class="data">
        <tr><td>remove a product, or add a reactant</td><td>shifts toward products</td></tr>
        <tr><td>lower the temperature</td><td>shifts the exothermic way</td></tr>
        <tr><td>add a catalyst</td><td>no shift; equilibrium is reached sooner</td></tr>
        <tr><td>add an inert gas at constant volume</td><td>no shift; no concentration changes</td></tr>
        <tr><td>change the volume when both sides have equal moles of gas</td><td>no shift</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: 'Three stresses, three shifts',
  },
  {
    kicker: '7.10', title: 'Le Châtelier through Q', sub: 'a stress moves Q or K, and the system follows',
    body: `
      <p class="lede">Every shift of 7.9 is the rule of 7.3: a stress makes <i>Q</i> ≠ <i>K</i>, and the reaction runs until they match again.</p>
      <p>For ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], and <i>K</i> = ${M.NO.K1.toFixed(2)} at the starting temperature.</p>
      <table class="data">
        <tr><th>stress</th><th><i>Q</i> just after</th><th><i>K</i></th><th>so</th></tr>
        <tr><td>add ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: reverse</td></tr>
        <tr><td>halve the volume</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: reverse</td></tr>
        <tr><td>heat</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: forward</td></tr>
      </table>
      <p>Halving the volume doubles every concentration. The top is squared and the bottom is not, so <i>Q</i> doubles: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Changing concentrations or volume changes <i>Q</i> but not <i>K</i>. Only a change of temperature changes <i>K</i>. Here heating raises <i>K</i>, because the forward reaction is endothermic. For an exothermic reaction, heating lowers <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: 'Q pushed off K, and back',
  },
  {
    kicker: '7.11', title: 'Solubility equilibria', sub: 'the solubility product, Ksp',
    body: `
      <p class="lede">In a <b>saturated solution</b> the solid dissolves as fast as its ions recombine on it. The equilibrium constant is the <b>solubility product</b>, <i>K</i><sub>sp</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). The solid is left out of the expression:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p>The <b>molar solubility</b> <i>s</i> is the moles of solid that dissolve per liter. Each mole of AgCl gives one ${AG} and one ${CL}, so <i>s</i>² = <i>K</i><sub>sp</sub> and <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Different ratios.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}. With [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> and [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> has the smaller <i>K</i><sub>sp</sub> but dissolves more. Rank solubilities by <i>K</i><sub>sp</sub> only for salts with the same ion ratio; otherwise compare <i>s</i>.</p>
      <p>The reverse works too: a measured solubility gives <i>K</i><sub>sp</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: 'Saturated AgCl',
  },
  {
    kicker: '7.12', title: 'The common-ion effect', sub: 'an ion already present lowers solubility',
    body: `
      <p class="lede">A salt is less soluble in a solution that already contains one of its ions.</p>
      <p>Dissolve AgCl in ${M.KSP.NaCl.toFixed(2)} M NaCl instead of water. The ${CL} from the NaCl pushes AgCl(s) ⇌ ${AG} + ${CL} toward the solid, as Le Châtelier predicts. <i>K</i><sub>sp</sub> is unchanged; the solubility is not:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> is so small that ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. In water <i>s</i> = ${sci(M.S_AGCL, 2)} M, so the common ion cuts the solubility about ${Math.round(M.COMMON_RATIO / 100) * 100}-fold.</p>
      <p>In the figure the right beaker is crowded with ${CL} and Na<sup>+</sup>, and the ${AG} that leaves the crystal is soon captured again.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: 'AgCl in water and in NaCl',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ['forward − reverse', `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ['Qc', y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ['Kc', `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ['Q = AB²/(A₂·B₂)', `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `A closed box: nothing gets in or out, so the ${AB.N} molecules can only turn into one another. A closed system is what lets a reversible reaction reach equilibrium.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: 'Molecules of A, the reactant. Each one turns into B at random, with a chance proportional to kf; the more A there is, the faster B forms.', facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ['forward rate kf[A]', `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: 'Molecules of B, the product. Each one turns back into A with a chance proportional to kr. A molecule that just changed swells for a moment.', facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ['reverse rate kr[B]', `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: '[A] falls and [B] rises until both level off at the dashed lines. At equilibrium they stay constant but not equal.', facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ['at equilibrium', `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: 'The forward rate kf[A] falls as A is used; the reverse rate kr[B] rises as B builds. Where they meet, there is no more net change: equilibrium.', facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ['at equilibrium', `${f(M.RATE_EQ, 3)} M/s each`]]; } },
  run1: { text: 'Run 1 starts with mostly A. The forward rate is larger, so B forms, until the rates match.', facts: s => dirQ(s.c, 0) },
  run2: { text: 'Run 2 starts with mostly B. The reverse rate is larger, so A forms. It ends where run 1 ends.', facts: s => dirQ(s.c, 1) },
  kline: { text: `K, the value Q takes at equilibrium: ${M.K_AB} for this reaction at this temperature. Below the line Q < K and the reaction runs forward; above it, in reverse.`, facts: () => [['K = kf/kr', `${M.K_AB}`], ['[B]/[A] at equilibrium', `${f(BE)}/${f(AE)}`]] },
  exp1: { text: 'Experiment 1: equal amounts of H₂ and I₂, no HI. HI forms until Q reaches K.', facts: hiF(0) },
  exp2: { text: 'Experiment 2: twice as much H₂ as I₂. Almost all the I₂ is used, but the same K results.', facts: hiF(1) },
  exp3: { text: 'Experiment 3: HI alone. Q starts infinite and the reaction runs in reverse, to the same K.', facts: hiF(2) },
  ice: { text: 'Experiment 1 over time. H₂ and I₂ fall together (equal starts, equal coefficients); HI rises twice as fast.', facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [['[H₂] = [I₂]', `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: 'The C row of the ICE table: H₂ and I₂ each lose x, and HI gains 2x, by the coefficients 1 : 1 : 2.', facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ['[H₂] at equilibrium', `${f(eh, 4)} M`]] },
  bigK: { text: 'K = 9: nine times as much B as A at equilibrium. Products are favored.', facts: magF(0) },
  oneK: { text: 'K = 1: equal amounts of A and B at equilibrium.', facts: magF(1) },
  smallK: { text: 'K = 1/9: nine times as much A as B. Reactants are favored, but some product is always there.', facts: magF(2) },
  step1: { text: 'Reaction (1), A ⇌ B. Its arrow is log K₁: reversing the reaction flips it, doubling the reaction doubles it.', facts: () => [['K₁', sciP(M.PROPS.K1)], ['log K₁', f(Math.log10(M.PROPS.K1))]] },
  step2: { text: 'Reaction (2), B ⇌ C, or a second copy of reaction (1). Added on after reaction (1).', facts: () => [['K₂', sciP(M.PROPS.K2)], ['log K₂', f(Math.log10(M.PROPS.K2))]] },
  overall: { text: 'The overall reaction. On a log scale its K is the sum of the arrows above it: adding reactions multiplies their K.', facts: s => [['now', ['A ⇌ C: K₁K₂', 'B ⇌ A: 1/K₁', '2A ⇌ 2B: K₁²'][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: 'Only A₂ and B₂: Q = 0, less than K, so AB will form.', facts: partF(0) },
  equil: { text: 'At equilibrium: the counts that give Q = K. Molecules still react, but AB forms as fast as it breaks up.', facts: partF(1) },
  other: { text: 'The same atoms with more AB than at equilibrium: Q > K, so AB will break up into A₂ and B₂.', facts: partF(2) },
  n2o4: { text: 'N₂O₄, colorless. It gains when NO₂ is added and when the volume is halved; it loses when the mixture is heated.', facts: noF },
  no2: { text: 'NO₂, brown. Two form from each N₂O₄, absorbing heat. Each stress changes it, and the system partly undoes the change.', facts: noF },
  qno: { text: 'Q = [NO₂]²/[N₂O₄]. Adding NO₂ or halving the volume throws it above K; the reaction then runs in reverse until Q = K.', facts: noF },
  kno: { text: 'K stays put under concentration and volume changes. Heating raises it, because the forward reaction is endothermic; then Q is below K and more NO₂ forms.', facts: () => [['K before heating', f(M.NO.K1)], ['K after heating', f(M.NO.K2)], ['ΔH°', '+57.2 kJ/mol']] },
  beaker: { text: 'Saturated AgCl in pure water: solid on the bottom, ions in solution, dissolving and precipitating at the same rate.', facts: () => [['Ksp', sciP(M.KSP.AgCl)], ['molar solubility', `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: 'Solid AgCl, an ionic lattice. Its "concentration" never changes, so it is left out of Ksp; any amount of solid will do, as long as some is present.', facts: () => [['Ksp = [Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  ions: { text: 'Ag⁺ (blue) and Cl⁻ (red) in solution. Ions leave the crystal and others land back on it; in a saturated solution the two rates are equal.', facts: () => [['[Ag⁺] = [Cl⁻] = s', `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: 'Saturated AgCl in 0.10 M NaCl. Same Ksp, far less AgCl dissolved.', facts: () => [['Ksp', sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: 'Solid AgCl in the NaCl solution. Fewer of its ions leave, because any Ag⁺ that does is quickly met by a Cl⁻.', facts: () => [['solubility here', `${sciP(M.S_COMMON)} M`], ['in water', `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: 'The few Ag⁺ ions. With [Cl⁻] fixed near 0.10 M by the NaCl, [Ag⁺] must be Ksp/0.10.', facts: () => [['[Ag⁺] = Ksp/[Cl⁻]', `${sciP(M.S_COMMON)} M`]] },
  common: { text: 'Na⁺ (gray) and Cl⁻ from the dissolved NaCl. The Cl⁻ is the common ion; Na⁺ takes no part.', facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ['solubility drop', `about ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
