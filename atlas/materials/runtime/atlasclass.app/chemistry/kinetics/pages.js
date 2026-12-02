// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = 'N<sub>2</sub>O<sub>5</sub>', NO2 = 'NO<sub>2</sub>', O2 = 'O<sub>2</sub>', NO3 = 'NO<sub>3</sub>', CO2 = 'CO<sub>2</sub>';
const N2O2 = 'N<sub>2</sub>O<sub>2</sub>', H2O2 = 'H<sub>2</sub>O<sub>2</sub>', H2O = 'H<sub>2</sub>O';
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Kinetics', sub: 'how fast, and by what path',
    body: `
      <p class="lede">Thermodynamics says whether a reaction can go. Kinetics says how fast it goes, and by what steps.</p>
      <p>In the box, ${N2O5} molecules (black) break down: 2 ${N2O5} → 4 ${NO2} + ${O2}. Each one that goes leaves two ${NO2} (blue) and half an ${O2} (gray). The graph follows the concentrations as it happens.</p>
      <p>The reaction is fastest at the start and slows as ${N2O5} runs out. Half of it is gone after ${D.half} s, half of what is left after another ${D.half} s.</p>
      <p>This chapter measures rates, finds the <b>rate law</b> that ties a rate to the concentrations, follows concentrations through time, and then looks inside: molecules colliding, the energy barrier they must cross, the sequence of steps a reaction takes, and how a catalyst opens a faster path.</p>`,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: 'N₂O₅ decomposing',
  },
  {
    kicker: '5.1', title: 'Reaction rates', sub: 'concentration change per unit time',
    body: `
      <p class="lede">The <b>rate</b> of a reaction is how fast the concentration of a reactant falls, or of a product rises, in M/s.</p>
      <p>The coefficients fix how the rates compare. For 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} forms twice as fast as ${N2O5} is used, and ${O2} half as fast. Divide each by its coefficient and they agree: that is the <b>rate of reaction</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Average rate.</b> From 0 to ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. So ${N2O5} is used at ${sci(-M.AVG)} M/s, ${NO2} forms at ${sci(-2 * M.AVG)} M/s and ${O2} at ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Instantaneous rate.</b> The slope of the red tangent: at <i>t</i> = ${D.at} s, ${N2O5} is being used at ${sci(RAT)} M/s, less than the average, because the rate falls as ${N2O5} is used up.</p>
      <p>Rates depend on reactant concentrations, temperature, the surface area of a solid reactant, and catalysts. Any property that tracks concentration (color by absorbance, gas pressure, conductivity) can be used to measure one.</p>`,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: 'Rate is a slope',
  },
  {
    kicker: '5.2', title: 'The rate law', sub: 'found from experiment, by initial rates',
    body: `
      <p class="lede">A <b>rate law</b> gives the rate in terms of reactant concentrations: rate = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> and <i>n</i> are the <b>orders</b> in each reactant; their sum is the overall order. <i>k</i> is the <b>rate constant</b>: fixed at one temperature, larger at a higher one. The orders must be measured: for an overall reaction they need not match the coefficients.</p>
      <p><b>The method of initial rates.</b> For 2 NO + ${O2} → 2 ${NO2}, rate = −Δ[${O2}]/Δ<i>t</i>, measured at the very start (the tangents at <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>trial</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>initial rate (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Trials 1 → 2: [NO] doubles, [${O2}] stays, and the rate goes up ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. So the reaction is second order in NO. Trials 1 → 3: [${O2}] doubles and the rate doubles: first order in ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>The units of <i>k</i> make rate come out in M/s. They tell the overall order: M/s for zero, s<sup>−1</sup> for first, M<sup>−1</sup> s<sup>−1</sup> for second, M<sup>−2</sup> s<sup>−1</sup> for third. In the figure the bars show each trial’s rate now: all fall as the reactants are used.</p>`,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: 'Three trials, three initial rates',
  },
  {
    kicker: '5.3', title: 'Concentration over time', sub: 'integrated rate laws, half-life and the straight-line test',
    body: `
      <p class="lede">Each simple order gives [A] as a function of time. One way of plotting the data is a straight line, and that tells the order.</p>
      <table class="data">
        <tr><th></th><th>zero</th><th>first</th><th>second</th></tr>
        <tr><td>rate</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] at <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>straight plot</td><td>[A] vs <i>t</i></td><td>ln[A] vs <i>t</i></td><td>1/[A] vs <i>t</i></td></tr>
        <tr><td>slope</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>The ${N2O5} data from 5.1, plotted three ways: only ln[A] against <i>t</i> is straight, so the decay is first order, and the slope is −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Half-life.</b> For a first-order reaction the time to halve is the same at every concentration:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s is ${D.tmax / D.half} half-lives, so ${D.A0.toFixed(3)} M falls to ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. Radioactive decay is first order too. For zero and second order the half-life changes as [A] falls.</p>
      <p><b>Example.</b> [${N2O5}] after ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, so [A] = ${LATER.toFixed(4)} M.</p>`,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: 'Which plot is straight?',
  },
  {
    kicker: '5.4', title: 'Elementary reactions', sub: 'one collision, one rate law you can write down',
    body: `
      <p class="lede">An <b>elementary reaction</b> is a single molecular event: one molecule falling apart, or two colliding. Its rate law follows from its equation.</p>
      <p>Two molecules can only react when they meet, and the number of A–B meetings per second is proportional to [A] × [B]. In the figure every A–B pair is a line, red when the two are close: double the A and the pairs double from ${M.PAIRS.left[0] * M.PAIRS.left[1]} to ${M.PAIRS.right[0] * M.PAIRS.right[1]}, and so do the meetings, on average.</p>
      <table class="data">
        <tr><th>elementary step</th><th>molecularity</th><th>rate law</th></tr>
        <tr><td>A → products</td><td>unimolecular</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → products</td><td>bimolecular</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → products</td><td>bimolecular</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → products</td><td>termolecular</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>For an elementary step only, the exponents are the coefficients. Three particles meeting at once is rare, so termolecular steps are rare; four is unknown.</p>
      <p>A unimolecular step needs no partner: each molecule has the same chance of going in each second, so the number that go is proportional to how many there are. That is why the ${N2O5} box in 5.1 decays first order.</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: 'Every A–B pair could collide',
  },
  {
    kicker: '5.5', title: 'The collision model', sub: 'hard enough, and the right way round',
    body: `
      <p class="lede">A collision makes products only if the molecules meet with the right <b>orientation</b> and with at least the <b>activation energy</b>, <i>E</i><sub>a</sub>, between them.</p>
      <p>In NO + O<sub>3</sub> → ${NO2} + ${O2}, the N of NO must strike an end O of ozone. The figure tries three times: O end first, it bounces; N end first but slow, it bounces; N end first and fast, an O moves over. Most collisions in a gas fail.</p>
      <p><b>Energies spread out.</b> At any temperature the molecules have a range of kinetic energies, the <b>Maxwell–Boltzmann distribution</b> (below). Only the tail at or above <i>E</i><sub>a</sub> (red) can react.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>fraction with <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>Warming flattens the curve and moves it right; the area under it stays 1. A ${M.MB.T2 - M.MB.T1} K rise gives ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} times as many molecules over the barrier here: a small change in temperature can make a big change in rate. Collisions also come more often, but that effect is far smaller.</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: 'Orientation, and the energy tail',
  },
  {
    kicker: '5.6', title: 'The reaction energy profile', sub: 'up over the barrier, down to products',
    body: `
      <p class="lede">An <b>energy profile</b> plots the energy of the reacting molecules as they turn from reactants into products.</p>
      <p>At the top is the <b>transition state</b> (or activated complex, ‡): bonds half broken, half made. It lasts no longer than a vibration and cannot be isolated.</p>
      <p>The climb from reactants to the top is <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. The drop from reactants to products is Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: the reaction is exothermic. The reverse reaction must climb ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>Most pairs climb part-way and fall back, as the ball does three times before it gets over. Heating gives more of them the energy to reach the top, so <i>k</i> rises. The <b>Arrhenius equation</b> says how:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> counts collisions with the right orientation; the exponential is the fraction with enough energy. The larger <i>E</i><sub>a</sub>, the smaller <i>k</i>, and the more strongly <i>k</i> depends on temperature. A graph of ln <i>k</i> against 1/<i>T</i> is a straight line of slope −<i>E</i><sub>a</sub>/<i>R</i>.</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: 'Over the barrier',
  },
  {
    kicker: '5.7', title: 'Reaction mechanisms', sub: 'the steps a reaction actually takes',
    body: `
      <p class="lede">Most reactions happen in several elementary steps. The sequence is the <b>mechanism</b>; its steps must add up to the overall equation.</p>
      <p>Below about 500 K, NO<sub>2</sub> + CO → NO + ${CO2} goes in two steps, played in the figure:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Add the steps and cancel what is on both sides: ${NO3}, and one ${NO2}.</p>
      <p>${NO3} is an <b>intermediate</b>: made in one step and used up in a later one (red in the figure). It never appears in the overall equation.</p>
      <p>A <b>catalyst</b> is the reverse: used in an early step and made again in a later one. It is also missing from the overall equation, but it is there at the start.</p>
      <p>A mechanism is a hypothesis. It must add up to the right equation and agree with the measured rate law (5.8); finding an intermediate supports it. Agreement makes a mechanism plausible, never proven.</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: 'NO₂ + CO, step by step',
  },
  {
    kicker: '5.8', title: 'Mechanism and rate law', sub: 'the slow step sets the pace',
    body: `
      <p class="lede">A reaction can go no faster than its slowest step: the <b>rate-determining step</b>. When that is the first step, the rate law is the slow step’s own.</p>
      <p>For NO<sub>2</sub> + CO, step 1 is slow and elementary, so the rate law is read from it:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO does not appear: it only joins in the fast step 2, which uses ${NO3} as fast as step 1 can make it. The reaction is second order in ${NO2} and zero order in CO, as experiments find. From the overall equation you might have guessed <i>k</i>[${NO2}][CO], which is wrong.</p>
      <p><b>Example.</b> With <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> and [${NO2}] = ${MR.no2.toFixed(2)} M, rate = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, whether [CO] is ${MR.co.toFixed(2)} M or twice that. Doubling [${NO2}] makes it ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>A rate law in terms of an intermediate is not finished: intermediates can’t be set in the lab. When the slow step comes later and uses an intermediate, see 5.9.</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: 'Step 1 is the bottleneck',
  },
  {
    kicker: '5.9', title: 'The pre-equilibrium approximation', sub: 'a fast equilibrium before the slow step',
    body: `
      <p class="lede">When a fast, reversible step comes before the slow one, the first step reaches equilibrium, and that equilibrium sets the intermediate’s concentration.</p>
      <p>A mechanism for 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>The slow step gives rate = <i>k</i><sub>2</sub>[${N2O2}][${O2}], but ${N2O2} is an intermediate. Step 1 goes back and forth many times for each trip over step 2 (the ball), so forward and reverse rates are equal:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>That is the rate law measured in 5.2, with <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. With <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> and <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>A single termolecular step, 2 NO + ${O2} → 2 ${NO2}, would give the same rate law. The rate law alone can’t decide between them.</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: 'Back and forth, then over',
  },
  {
    kicker: '5.10', title: 'Multistep energy profiles', sub: 'one hump per step, a valley per intermediate',
    body: `
      <p class="lede">The energy profile of a mechanism has one barrier for each elementary step, and a valley for each intermediate.</p>
      <p>For NO<sub>2</sub> + CO: the first hump is step 1, its peak the first transition state. The valley is ${NO3} + NO + CO, the intermediate stage. The second hump is step 2.</p>
      <p>Each step’s <i>E</i><sub>a</sub> is measured from the valley just before it. Step 1’s is the larger, so step 1 is slower: <b>the rate-determining step has the largest activation energy</b>.</p>
      <p>The overall Δ<i>H</i> is products minus reactants, whatever the path. From enthalpies of formation:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Reading a profile: count the humps for the number of steps; the valleys between them are intermediates; the highest barrier marks the slow step; the end levels give the sign of Δ<i>H</i>.</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: 'Two steps, two barriers',
  },
  {
    kicker: '5.11', title: 'Catalysis', sub: 'a new path with a lower barrier',
    body: `
      <p class="lede">A <b>catalyst</b> speeds a reaction by giving it a new mechanism with a lower activation energy. It is used in one step and made again in a later one, so it is not used up.</p>
      <p>Hydrogen peroxide decomposes slowly, 2 ${H2O2} → 2 ${H2O} + ${O2}. Iodide ions speed it up:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> goes in and comes back out; IO<sup>−</sup> is an intermediate. The rate law, from the slow step, is <i>k</i>[${H2O2}][I<sup>−</sup>]: a catalyst can appear in the rate law, though not in the overall equation.</p>
      <p><i>E</i><sub>a</sub> falls from about ${M.CAT.Ea} to about ${M.CAT.EaCat} kJ/mol. At ${M.CAT.T} K, with nothing else changed, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> makes <i>k</i> about ${sci(M.SPEEDUP, 0)} times larger. The start and end levels do not move, so Δ<i>H</i> (${M.CAT.dH} kJ) is unchanged, and so is the equilibrium the reaction reaches. The forward and reverse reactions are sped up alike.</p>
      <p><b>Kinds of catalysis.</b> In <b>acid–base</b> catalysis a reactant gains or loses a proton, which makes it react faster. In <b>surface</b> catalysis (a metal, for example) reactants bind to a surface, which forms a new intermediate or brings them together in the right orientation. <b>Enzymes</b> bind reactants in an active site and work in these same ways.</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: 'A lower path',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Each black ball is one ${N2O5} molecule. Each one that breaks down leaves two ${NO2} (blue) and, for every two, one ${O2} (gray). Every molecule has the same chance of going in each second, so the number going is proportional to the number left: first order.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] against time: it falls by half every ${D.half} s, ever more slowly.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (blue) rises twice as fast as [${N2O5}] falls; [${O2}] (gray) half as fast. Together they show the 4 : 1 of the equation.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `The tangent to [${N2O5}] at this moment. Its slope, a negative number, is Δ[${N2O5}]/Δt now: the instantaneous rate at which ${N2O5} is used.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`rate of ${NO2} formation`, `${sci(2 * M.useRate(t))} M/s`], ['rate of reaction', `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] in three mixtures of NO and ${O2}. Trial 2 starts with twice the NO of trial 1; trial 3 with twice the ${O2}.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`trial ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: 'The tangents at t = 0. Their slopes are minus the initial rates, measured before the concentrations have changed: so each trial’s starting concentrations are known exactly.', facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `Each trial’s rate, k[NO]²[${O2}], as the reaction runs; the line marks its initial rate. Every rate falls as reactants are used, which is why initial rates are compared.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] against t: curved. Every ${D.half} s it halves, the mark of a first-order decay.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: 'ln[A] against t: a straight line, so the reaction is first order. Its slope is −k.', facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: '1/[A] against t: curved upward. A second-order reaction would give a straight line here.', facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A and ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} A–B pairs. A line turns red while its pair is close enough to collide.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `Twice the A: ${M.PAIRS.right[0] * M.PAIRS.right[1]} pairs, so twice the collisions on average. Rate = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ['ratio to the left box', `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: 'Ozone, bent. Its end oxygen atoms are weakly held: NO can take one, if it strikes with its N end and hard enough.', facts: () => [['reaction', 'NO + O₃ → NO₂ + O₂']] },
  no: { text: 'Nitrogen monoxide. The arrow is its velocity: short is slow. Only the third try has both the orientation and the energy.', facts: s => [['this try', { wrong: 'wrong orientation', slow: 'too little energy', good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: 'How many molecules have each kinetic energy. The faint curves are 300 K (taller) and 400 K (flatter, further right); the dark one moves between them. The area under each is 1.', facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ['most likely energy', `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: 'The molecules with at least Eₐ. A small rise in temperature makes this tail much larger.', facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ['fraction ≥ Eₐ', M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: 'The activation energy: the least energy a collision needs to react. It does not change with temperature.', facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: 'The energy of the reacting pair along the reaction. The peak is the transition state.', facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: 'The activation energy: from the reactants’ level to the transition state. The larger it is, the slower the reaction.', facts: () => [['Eₐ (forward)', `${M.PROF.Ea} kJ/mol`], ['Eₐ (reverse)', `${M.EaRev} kJ/mol`]] },
  dh: { text: 'ΔH: products’ level minus reactants’. Negative: exothermic. It has no effect on the rate.', facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: 'One reacting pair. Most climb part-way and fall back; one with enough energy crosses the top.', facts: () => [['needs at least', `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Two ${NO2} molecules. In step 1 one O passes from one to the other: ${NO3} + NO.`, facts: () => [['step 1', 'NO₂ + NO₂ → NO₃ + NO']] },
  co: { text: `CO waits out step 1. In step 2 it takes an O from ${NO3}, becoming ${CO2} and leaving ${NO2}.`, facts: () => [['step 2', 'NO₃ + CO → NO₂ + CO₂']] },
  intermediate: { text: `${NO3}, the intermediate: made in step 1, used up in step 2, absent from the overall equation.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? 'step 1' : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : 'NO₃ present']] },
  step1: { text: 'The slow step. Its rate law, k₁[NO₂]², is the rate law of the whole reaction.', facts: () => [['rate law', 'k₁[NO₂]²'], ['order in CO', '0']] },
  step2: { text: 'The fast step: it uses NO₃ as soon as step 1 makes it, so it has no effect on the rate.', facts: () => [['rate law of the step', 'k₂[NO₃][CO]']] },
  preCurve: { text: 'A low first barrier (the fast, reversible step), a shallow valley (N₂O₂ + O₂), a high second barrier (the slow step).', facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: 'The system crosses the first barrier back and forth many times before it crosses the second once: step 1 stays at equilibrium.', facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [['step 1, forward', `${a}`], ['step 1, back', `${b}`], ['step 2', `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: 'Two humps: two elementary steps. The valley between is the intermediate stage, NO₃ + NO + CO.', facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: 'Step 1’s activation energy, from the reactants: the larger one, so step 1 is rate-determining.', facts: () => [['rate law', 'k[NO₂]²']] },
  ea2: { text: 'Step 2’s activation energy, measured up from the intermediate’s valley: smaller, so step 2 is fast.', facts: () => [['step 2', 'NO₃ + CO → NO₂ + CO₂']] },
  multiDH: { text: 'The overall ΔH, from enthalpies of formation. It is the same by any path.', facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: 'The system crosses both barriers, in order, once each.', facts: () => [] },
  uncat: { text: 'The uncatalysed path: one high barrier. The black ball tries, and falls back.', facts: () => [['Eₐ', `about ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: 'With I⁻: two lower barriers, one per step of the new mechanism. The red ball gets over.', facts: () => [['Eₐ (slow step)', `about ${M.CAT.EaCat} kJ/mol`], ['k larger by', `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: 'The barriers with and without the catalyst. The catalyst lowers Eₐ; the start and end levels stay where they are.', facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ['with I⁻', `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: 'ΔH is fixed by the start and end levels: a catalyst does not change it.', facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
