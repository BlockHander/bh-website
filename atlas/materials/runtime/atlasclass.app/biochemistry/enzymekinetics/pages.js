// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Enzymes', sub: 'how fast, and how to slow them down',
    body: `
      <p class="lede">Almost every reaction in a cell is catalyzed by an enzyme. Without them, most would take years; with them, milliseconds.</p>
      <p>The figure follows one reaction’s free energy from substrate (S) to product (P). Grey is the path without the enzyme; red is the path with it. Both start and end at the same levels: the enzyme changes how fast the reaction goes, not how far.</p>
      <p>This chapter asks how an enzyme lowers the barrier, then measures the result. The <b>Michaelis–Menten equation</b> describes how the rate depends on substrate concentration, with two constants, <i>K</i><sub>m</sub> and <i>V</i><sub>max</sub>, that characterize every enzyme. Plotted another way, those constants reveal how <b>inhibitors</b>, including many drugs, act. The chapter ends with the enzymes that do not follow the simple equation: the <b>allosteric</b> enzymes that control metabolic pathways.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: 'Two paths over the barrier',
  },
  {
    kicker: '3.1', title: 'Lowering the barrier', sub: 'binding the transition state',
    body: `
      <p class="lede">A reaction’s rate depends on the height of its barrier, the activation energy Δ<i>G</i><sup>‡</sup>. An enzyme lowers it by binding the transition state more tightly than the substrate.</p>
      <p>The rate constant falls off exponentially with the barrier, so each ${f1(M.perTenfold)} kJ/mol of barrier removed at ${M.T} K makes the reaction ten times faster:</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>Worked example.</b> In the figure, the enzyme lowers the barrier from ${B.uncat} to ${B.cat} kJ/mol, by ${ddG} kJ/mol. The rate rises by <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}. Real enzymes speed reactions by factors of 10<sup>6</sup> to 10<sup>17</sup>.</p>
      <p>The overall Δ<i>G</i> (${B.dG} kJ/mol here) is unchanged, so the equilibrium is unchanged: an enzyme speeds the forward and reverse reactions by the same factor.</p>
      <p>How an active site does it:</p>
      <ul>
        <li><b>Binding energy.</b> Many weak interactions with the substrate are made fully only in the transition state, paying for the distortion and holding reacting groups in the right place.</li>
        <li><b>Acid–base catalysis.</b> Side chains such as histidine donate or accept protons.</li>
        <li><b>Covalent catalysis.</b> A side chain forms a short-lived covalent bond with the substrate. In chymotrypsin, Ser195 attacks the peptide bond, made reactive by His57 and Asp102: the <b>catalytic triad</b>.</li>
        <li><b>Metal ions</b> orient substrates and stabilize charges.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: 'A lower activation energy',
  },
  {
    kicker: '3.2', title: 'Michaelis–Menten kinetics', sub: 'rate against substrate',
    body: `
      <p class="lede">The enzyme binds substrate, then converts it: E + S ⇌ ES → E + P. As [S] rises, more enzyme is busy, until all of it is, and the rate levels off.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub> is the <b>initial rate</b>, measured before much product builds up. <b><i>V</i><sub>max</sub></b> is the rate with every enzyme molecule occupied. <b><i>K</i><sub>m</sub></b>, the Michaelis constant, is the substrate concentration that gives half of <i>V</i><sub>max</sub>: set [S] = <i>K</i><sub>m</sub> and <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2.</p>
      <p>The equation rests on the <b>steady-state assumption</b>: [ES] stays constant because it forms as fast as it breaks down. Then <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. When <i>k</i><sub>2</sub> is much smaller than <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> approaches the dissociation constant of ES, and a low <i>K</i><sub>m</sub> means tight binding; in general it is not a pure affinity.</p>
      <ul>
        <li>At [S] much less than <i>K</i><sub>m</sub>, the rate is nearly proportional to [S] (first order).</li>
        <li>At [S] much greater than <i>K</i><sub>m</sub>, the rate is nearly <i>V</i><sub>max</sub> whatever [S] (zero order).</li>
      </ul>
      <p><b>Worked example.</b> The enzyme in the figure (hypothetical) has <i>K</i><sub>m</sub> = ${K.Km} µM and <i>V</i><sub>max</sub> = ${K.Vmax} µM/s. At [S] = ${S4} µM, four times <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, ${Math.round(v4 / K.Vmax * 100)}% of <i>V</i><sub>max</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: 'The Michaelis–Menten curve',
  },
  {
    kicker: '3.3', title: 'Turnover and efficiency', sub: 'kcat and kcat/Km',
    body: `
      <p class="lede"><i>V</i><sub>max</sub> depends on how much enzyme is present. Divide it out and you get a property of the enzyme itself: how many substrates one active site converts each second.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub> is the <b>turnover number</b>. <b>Worked example.</b> The figure’s <i>V</i><sub>max</sub> of ${K.Vmax} µM/s with ${M.E_TOTAL} µM enzyme gives <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: each enzyme molecule makes ${M.kcat.toLocaleString('en-US')} products a second, one every ${1000 / M.kcat} ms.</p>
      <table class="data">
        <tr><th>enzyme</th><th>substrate</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>In a cell, substrates are usually well below <i>K</i><sub>m</sub>. There the rate is <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], so <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, the <b>specificity constant</b>, measures how well an enzyme works at low substrate and compares its preference between two substrates.</p>
      <p>It cannot exceed the rate at which enzyme and substrate meet by diffusion, about 10<sup>8</sup> to 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Some enzymes, among them acetylcholinesterase, carbonic anhydrase, fumarase and triose phosphate isomerase, come close: they convert nearly every substrate they touch. They are <b>catalytically perfect</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: 'One active site, turning over',
  },
  {
    kicker: '3.4', title: 'The double-reciprocal plot', sub: 'Lineweaver–Burk',
    body: `
      <p class="lede">Taking the reciprocal of both sides of the Michaelis–Menten equation turns its curve into a straight line, which makes <i>K</i><sub>m</sub> and <i>V</i><sub>max</sub> easy to read off.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>Plot 1/<i>v</i><sub>0</sub> against 1/[S]:</p>
      <ul>
        <li>the <b>y-intercept</b> is 1/<i>V</i><sub>max</sub> (infinite substrate);</li>
        <li>the <b>x-intercept</b> is −1/<i>K</i><sub>m</sub>;</li>
        <li>the <b>slope</b> is <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>.</li>
      </ul>
      <p>For the figure’s enzyme: y-intercept 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, x-intercept −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, slope ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
      <p>The plot has a weakness: the points at the lowest [S] are the least precise and land farthest out, where they pull the line the most. Today <i>K</i><sub>m</sub> and <i>V</i><sub>max</sub> are fitted to the curve directly by computer. The double-reciprocal plot survives because it shows at a glance how an inhibitor acts, which is the next page.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: 'Reciprocals make a line',
  },
  {
    kicker: '3.5', title: 'Inhibitors', sub: 'competitive, uncompetitive, mixed and irreversible',
    body: `
      <p class="lede">A reversible inhibitor binds the enzyme and lets go. Where it binds decides which constant it changes, and each kind leaves its own mark on the double-reciprocal plot.</p>
      <p>Define <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (for binding to E) and <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (for binding to ES).</p>
      <table class="data">
        <tr><th>inhibitor</th><th>binds</th><th>apparent <i>K</i><sub>m</sub></th><th>apparent <i>V</i><sub>max</sub></th><th>lines</th></tr>
        <tr><td>competitive</td><td>E (the active site)</td><td><i>αK</i><sub>m</sub></td><td>unchanged</td><td>meet on the y-axis</td></tr>
        <tr><td>uncompetitive</td><td>ES only</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>parallel</td></tr>
        <tr><td>mixed</td><td>E and ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>meet left of the y-axis</td></tr>
      </table>
      <p>A <b>competitive</b> inhibitor can be outcompeted: at high enough [S] the enzyme still reaches <i>V</i><sub>max</sub>. Methanol poisoning is treated this way, with ethanol competing for alcohol dehydrogenase. Mixed inhibition with <i>α</i> = <i>α</i>′ is called <b>noncompetitive</b>: <i>V</i><sub>max</sub> falls but <i>K</i><sub>m</sub> does not change.</p>
      <p><b>Worked example.</b> A competitive inhibitor with <i>K</i><sub>I</sub> = ${M.KI} µM is present at 10 µM, so <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. The apparent <i>K</i><sub>m</sub> doubles to ${kmApp} µM; <i>V</i><sub>max</sub> stays ${K.Vmax} µM/s.</p>
      <p><b>Irreversible</b> inhibitors bond covalently or bind so tightly they never leave. Aspirin acetylates a serine of cyclooxygenase; penicillin acylates the transpeptidase that builds bacterial cell walls.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: 'How inhibitors move the lines',
  },
  {
    kicker: '3.6', title: 'Regulatory enzymes', sub: 'allosteric control and covalent switches',
    body: `
      <p class="lede">The enzymes that control a pathway do not follow Michaelis–Menten kinetics. Their curves are sigmoid, and other molecules slide them.</p>
      <p>An <b>allosteric</b> enzyme usually has several subunits and active sites that cooperate, like hemoglobin’s hemes. Its rate rises steeply over a narrow range of [S], so a small change in substrate makes a large change in rate. Since its curve is not a hyperbola, its half-maximal concentration is called <i>K</i><sub>0.5</sub>, not <i>K</i><sub>m</sub>.</p>
      <p><b>Effectors</b> (modulators) bind at <b>regulatory sites</b> away from the active site. An activator stabilizes the active form and slides the curve left; an inhibitor slides it right. In the figure (hypothetical numbers) <i>K</i><sub>0.5</sub> moves between ${M.ALLO.act} and ${M.ALLO.inh} mM. At ${M.ALLO.K} mM substrate the rate swings from ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% to ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% of <i>V</i><sub>max</sub> with no change in substrate at all.</p>
      <p>Often the inhibitor is the pathway’s own end product: <b>feedback inhibition</b>. In <i>E. coli</i>, CTP, the end of the pyrimidine pathway, inhibits aspartate transcarbamoylase, its first committed step; ATP activates it, keeping the purine and pyrimidine supplies in balance.</p>
      <p>Enzymes are also switched by <b>covalent modification</b>, above all phosphorylation of serine, threonine or tyrosine by kinases (removed by phosphatases); by cutting an inactive <b>zymogen</b> into the active enzyme (trypsinogen to trypsin); and by changing how much enzyme the cell makes.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: 'Effectors slide the curve',
  },
];

export const PLATES = {
  uncat: { text: 'The reaction with no enzyme: a high barrier, so few molecules cross it each second.', facts: () => [['Ea', `${B.uncat} kJ/mol`]] },
  cat: { text: 'The same reaction in the active site: the barrier is lower because the enzyme binds the transition state tightly.', facts: () => [['Ea', `${B.cat} kJ/mol`], ['faster by', sci(up)]] },
  ea: { text: 'Activation energies, measured from the reactants to the top of each hump.', facts: () => [['lowered by', `${ddG} kJ/mol`], ['per factor of 10', `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: 'The overall free-energy change: unchanged by the enzyme, so the equilibrium is unchanged.', facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: 'The initial rate at each substrate concentration. Hyperbolic: first order at low [S], zero order at high.', facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: 'Vmax: all enzyme busy. The curve approaches it but never reaches it.', facts: () => [['Vmax', `${K.Vmax} µM/s`]] },
  km: { text: 'Km: the substrate concentration giving half of Vmax.', facts: () => [['Km', `${K.Km} µM`]] },
  enzyme: { text: 'One enzyme molecule. Most of it is scaffolding that holds the active site in shape.', facts: () => [['turnovers so far', `${LIVE.made}`]] },
  site: { text: 'The active site: a pocket lined with side chains that bind the substrate and catalyze.', facts: () => [['in the figure', `one turnover every ${M.ES.step} s`]] },
  substrates: { text: 'Substrate (blue) diffuses in and binds; product (red) is released and the site is free again.', facts: () => [] },
  none: { text: 'The uninhibited enzyme on a double-reciprocal plot.', facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: 'Competitive inhibitor: binds the free enzyme’s active site. Apparent Km rises by α; Vmax unchanged, so the lines meet on the y-axis.', facts: s => [['α', f2(M.alphaNow(s.c))], ['apparent Km', `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: 'Uncompetitive inhibitor: binds only the ES complex. Km and Vmax both fall by α′, so the slope is unchanged and the lines are parallel.', facts: s => [['α′', f2(M.alphaNow(s.c))], ['apparent Vmax', `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: 'An allosteric enzyme with no effector bound: a sigmoid curve.', facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: 'The same enzyme with an effector bound. Activators lower K0.5; inhibitors raise it.', facts: s => [['K0.5 now', `${f1(M.kNow(s.c))} mM`]] },
};
