// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Cellular energetics', sub: 'enzymes, light and respiration',
    body: `
      <p class="lede">A cell is a highly ordered system, and order costs energy. Every living thing needs a steady supply of it, and gets it through reactions that enzymes run.</p>
      <p>On the left, a <b>chloroplast</b> captures light energy and stores it in glucose, releasing O<sub>2</sub>. On the right, a <b>mitochondrion</b> breaks glucose down with that O<sub>2</sub>, back to CO<sub>2</sub> and H<sub>2</sub>O, and keeps the released energy in <b>ATP</b>, the molecule the cell spends.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>Photosynthesis runs this equation backwards, driven by light. Matter goes round the loop; energy does not. It enters as light and leaves as heat.</p>
      <p>This chapter takes apart the enzymes that make each step fast, the coupling that lets ATP pay for work, and the two pathways: photosynthesis and cellular respiration.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: 'Matter cycles, energy flows',
  },
  {
    kicker: '3.1', title: 'Enzymes', sub: 'a pocket shaped for one substrate',
    body: `
      <p class="lede">An <b>enzyme</b> is a catalyst, nearly always a protein, that speeds up one reaction without being used up.</p>
      <p>The molecule it acts on is its <b>substrate</b>. The substrate binds in the <b>active site</b>, a pocket in the folded protein lined by amino acid side chains. For the reaction to happen, the substrate’s <b>shape and charge</b> must be compatible with the active site: a positively charged side chain attracts a negatively charged region of the substrate, a nonpolar patch holds a nonpolar one.</p>
      <p>That is why an enzyme is <b>specific</b>. In the figure the blue molecule has the wrong shape; it drifts past and nothing happens.</p>
      <p>When the substrate binds, the enzyme changes shape slightly and closes around it: <b>induced fit</b>. The enzyme–substrate complex strains the bond to be broken, the products are released, and the enzyme is free to take another substrate, unchanged.</p>
      <p>The active site’s shape comes from the protein’s 3-D folding, so anything that changes the folding changes what the enzyme can do (3.2).</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: 'Bind, fit, react, release',
  },
  {
    kicker: '3.1', title: 'Lowering the barrier', sub: 'activation energy',
    body: `
      <p class="lede">Even a reaction that releases energy has to be pushed over a hill first. The height of that hill is the <b>activation energy</b>, <i>E</i><sub>a</sub>.</p>
      <p>The figure plots free energy <i>G</i> along the reaction. Without the enzyme (ink), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; few molecules have enough energy to cross, so the reaction is slow. The enzyme (red) gives a path with <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, and far more molecules make it over.</p>
      <table class="data">
        <tr><th></th><th>without enzyme</th><th>with enzyme</th></tr>
        <tr><td>activation energy (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> of the reaction (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>For these barriers, at body temperature the catalyzed reaction runs about ${sci(M.SPEEDUP)} times faster.</p>
      <p>What the enzyme does <b>not</b> change: the energy of the reactants and products, so Δ<i>G</i> is the same, and the direction the reaction goes. An enzyme speeds a reaction that would happen anyway; it cannot make an energy-requiring reaction go on its own.</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: 'The same reaction, a lower hill',
  },
  {
    kicker: '3.2', title: 'Temperature and pH', sub: 'each enzyme has its best conditions',
    body: `
      <p class="lede">An enzyme works fastest at an <b>optimum</b> temperature and pH. Away from it, the rate falls.</p>
      <p><b>Temperature.</b> Warming speeds molecules, so they collide more often and with more energy: below the optimum the rate rises, often about ${M.TEMP.q10}× for every 10 °C. Above it, the heat breaks the hydrogen bonds and other weak interactions that hold the protein’s shape, the active site loses its shape, and the rate drops steeply. This is <b>denaturation</b>. In the figure the optimum is about ${Math.round(M.T_OPT)} °C, typical of a human enzyme.</p>
      <p><b>Q<sub>10</sub>.</b> The factor by which a rate changes over 10 °C. If a reaction runs at ${Q.r1} μmol/min at ${Q.T1} °C and ${Q.r2} μmol/min at ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> H<sup>+</sup> concentration changes the charges on side chains, which changes the protein’s folding and the charges in the active site. Pepsin works in the stomach (optimum pH ${M.PH.pepsin}); trypsin in the small intestine (optimum pH ${M.PH.trypsin}).</p>
      <p>Denaturation is sometimes reversible: if the shape returns when conditions do, so does the activity.</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: 'Rate against temperature and pH',
  },
  {
    kicker: '3.2', title: 'Concentration and inhibitors', sub: 'what fills the active sites',
    body: `
      <p class="lede">With more substrate, more active sites are occupied at any moment, so the rate rises, until nearly every site is busy and the rate levels off at <b>V<sub>max</sub></b> (here ${M.MM.Vmax} μmol/min).</p>
      <p>At that point only more <b>enzyme</b> makes it faster: with substrate in excess, the rate is proportional to the enzyme concentration. Products piling up slow the net reaction too.</p>
      <p>An <b>inhibitor</b> lowers the rate.</p>
      <table class="data">
        <tr><th></th><th>binds</th><th>more substrate</th></tr>
        <tr><td>competitive</td><td>the active site</td><td>outcompetes it: same V<sub>max</sub></td></tr>
        <tr><td>noncompetitive</td><td>another site (allosteric)</td><td>does not help: lower V<sub>max</sub></td></tr>
      </table>
      <p>A <b>competitive inhibitor</b> resembles the substrate and takes the active site; at high [S] the substrate wins most sites, so the blue curve still climbs toward ${M.MM.Vmax}. A <b>noncompetitive inhibitor</b> binds an <b>allosteric site</b> and changes the enzyme’s shape so the active site no longer works; the red curve tops out at ${M.MM.VmaxNon}, however much substrate is added.</p>
      <p>Cells use this: the end product of a pathway often inhibits its first enzyme allosterically (<b>feedback inhibition</b>). Many enzymes also need a <b>cofactor</b> (a metal ion such as Mg<sup>2+</sup>) or <b>coenzyme</b> (an organic molecule, often from a vitamin) to take their working shape.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: 'Rate against [S], and two inhibitors',
  },
  {
    kicker: '3.3', title: 'Cellular energy', sub: 'ATP pays for what will not go alone',
    body: `
      <p class="lede">Life is ordered, and order does not keep itself. Living systems need a <b>constant input of energy</b>; it is passed along in sequential pathways and some is lost as heat at every step.</p>
      <p>This does not break the second law of thermodynamics: the cell becomes more ordered while its surroundings become more disordered, with heat and simpler molecules (CO<sub>2</sub>, H<sub>2</sub>O) released. When energy input stops, order is lost and the organism dies.</p>
      <p>A reaction with Δ<i>G</i> &lt; 0 releases energy (<b>exergonic</b>) and can go by itself. One with Δ<i>G</i> &gt; 0 needs energy (<b>endergonic</b>). The cell runs an endergonic reaction by <b>coupling</b> it to an exergonic one, usually the hydrolysis of <b>ATP</b>.</p>
      <p><b>Example.</b> Making glutamine from glutamate and ammonia:</p>
      <table class="data">
        <tr><th>reaction</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamate + NH<sub>3</sub> → glutamine</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>coupled</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>The coupling is chemical: ATP hands its last phosphate to glutamate, the phosphorylated glutamate is less stable and reacts with NH<sub>3</sub>, and the phosphate leaves. The pair has Δ<i>G</i> &lt; 0, so it goes.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: 'Coupling: ATP drives glutamine synthesis',
  },
  {
    kicker: '3.4', title: 'The light reactions', sub: 'light, an electron chain and a proton gradient',
    body: `
      <p class="lede">In the thylakoid membranes of the chloroplast, light energy is turned into the chemical energy of ATP and NADPH.</p>
      <p><b>Capturing light.</b> Chlorophylls in <b>photosystem II</b> and <b>photosystem I</b> absorb light, which excites electrons to a higher energy level. Other pigments (chlorophyll <i>b</i>, carotenoids) absorb other wavelengths and pass the energy on; this variety of molecules widens the range of light a plant can use.</p>
      <p><b>The electron transport chain.</b> Excited electrons leave PS II and pass along carriers to PS I, which re-excites them, and then to NADP<sup>+</sup>, making <b>NADPH</b>. PS II replaces its electrons by splitting water: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. That is where the O<sub>2</sub> comes from.</p>
      <p><b>Chemiosmosis.</b> The electrons’ energy pumps H<sup>+</sup> into the thylakoid space, and water splitting adds more there. The lumen reaches about pH ${M.PH_THY.lumen}, the stroma about pH ${M.PH_THY.stroma}: ${M.PH_FOLD.toLocaleString('en')} times more H<sup>+</sup> inside. H<sup>+</sup> can only flow back out through <b>ATP synthase</b>; the flow turns its rotor, and the turning makes ATP from ADP and P<sub>i</sub> on the stroma side.</p>
      <p>Photosynthesis first evolved in prokaryotes (cyanobacteria), whose O<sub>2</sub> changed Earth’s atmosphere; chloroplasts descend from such a cell.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: 'The thylakoid membrane',
  },
  {
    kicker: '3.4', title: 'The Calvin cycle', sub: 'carbon fixed into sugar',
    body: `
      <p class="lede">In the stroma, the ATP and NADPH from the light reactions power the <b>Calvin cycle</b>, which builds sugar from CO<sub>2</sub>.</p>
      <p><b>Fixation.</b> The enzyme rubisco attaches each CO<sub>2</sub> to a 5-carbon acceptor (RuBP); the product splits into two 3-carbon molecules.</p>
      <p><b>Reduction.</b> ATP and the electrons of NADPH turn those into the 3-carbon sugar <b>G3P</b>.</p>
      <p><b>Regeneration.</b> Most of the G3P, with more ATP, is rearranged back into the acceptor, so the cycle can continue. The rest leaves to make glucose and other molecules.</p>
      <p><b>The count.</b> Carbon is conserved, so to export one 3-carbon G3P the cycle must fix ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>per G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>per glucose (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>The light reactions and the Calvin cycle depend on each other: the cycle returns ADP and NADP<sup>+</sup> for the membrane to recharge. In the dark, ATP and NADPH run out and the cycle stops. The names of the intermediates are here only to follow the carbon; the exam does not ask for them.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: 'Carbon around the Calvin cycle',
  },
  {
    kicker: '3.5', title: 'Glycolysis and the Krebs cycle', sub: 'taking glucose apart',
    body: `
      <p class="lede">Cellular respiration releases the energy in glucose step by step. The first stages strip off its carbon as CO<sub>2</sub> and load its electrons onto carriers.</p>
      <p><b>Glycolysis</b>, in the cytosol, splits glucose into two 3-carbon <b>pyruvate</b>. It invests ${G.atpIn} ATP and makes ${G.atpOut}, a net ${G.atpOut - G.atpIn} ATP, and loads ${G.nadh} NAD<sup>+</sup> to NADH. It needs no O<sub>2</sub>.</p>
      <p><b>Pyruvate oxidation.</b> Pyruvate is carried into the mitochondrial matrix and converted to <b>acetyl-CoA</b>, releasing a CO<sub>2</sub> and making an NADH.</p>
      <p><b>The Krebs cycle</b>, in the matrix, oxidises the acetyl group to 2 CO<sub>2</sub>, making ATP, NADH and FADH<sub>2</sub>. It turns twice per glucose.</p>
      <table class="data">
        <tr><th>per glucose</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>glycolysis</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>pyruvate oxidation</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>Krebs cycle</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>total</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>All six carbons of glucose leave as the 6 CO<sub>2</sub> of the overall equation. Only ${M.SUBSTRATE_ATP} ATP have been made so far; most of the energy is in the ${M.NADH_TOTAL + M.FADH2_TOTAL} loaded carriers.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: 'Glucose to CO₂, per glucose',
  },
  {
    kicker: '3.5', title: 'Oxidative phosphorylation', sub: 'the chain, the gradient and ATP synthase',
    body: `
      <p class="lede">NADH and FADH<sub>2</sub> deliver their electrons to the <b>electron transport chain</b> in the inner mitochondrial membrane. In prokaryotes, the chain sits in the plasma membrane.</p>
      <p>The electrons pass from carrier to carrier, each holding them more tightly, and the energy they release pumps H<sup>+</sup> from the matrix into the intermembrane space. At the end, <b>O<sub>2</sub> is the final electron acceptor</b>: it takes the electrons and H<sup>+</sup> and becomes water. Some prokaryotes use another final acceptor, such as sulfate or nitrate.</p>
      <p>The gradient drives H<sup>+</sup> back through ATP synthase, which turns and makes ATP: <b>chemiosmosis</b>, as in the chloroplast. The folding of the inner membrane into <b>cristae</b> gives room for many chains.</p>
      <p><b>The yield.</b> About ${M.RESP.perNADH} ATP per NADH and ${M.RESP.perFADH2} per FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>That is about ${Math.round(M.EFFICIENCY * 100)}% of glucose’s ${M.GLUCOSE_KJ} kJ/mol kept as ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); the rest is heat. Without O<sub>2</sub>, the chain backs up and stops.</p>
      <p><b>Uncoupling.</b> If H<sup>+</sup> leak back across the membrane without passing through ATP synthase, the electron transport goes on but the gradient’s energy is released as heat. Brown fat does this deliberately, to keep endotherms warm.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: 'The inner mitochondrial membrane',
  },
  {
    kicker: '3.5', title: 'Fermentation', sub: 'ATP without oxygen',
    body: `
      <p class="lede">Without O<sub>2</sub>, glycolysis can still make ${M.FERM.atp} ATP per glucose, if it has NAD<sup>+</sup>.</p>
      <p>Glycolysis turns NAD<sup>+</sup> into NADH. With no O<sub>2</sub> to empty the chain, the NADH cannot unload there, and the cell would soon run out of NAD<sup>+</sup>. <b>Fermentation</b> regenerates it: pyruvate (or a product of it) takes NADH’s electrons.</p>
      <table class="data">
        <tr><th></th><th>pyruvate becomes</th><th>where</th></tr>
        <tr><td>lactic acid fermentation</td><td>lactate</td><td>muscle cells, some bacteria</td></tr>
        <tr><td>alcohol fermentation</td><td>ethanol + CO<sub>2</sub></td><td>yeast, some bacteria</td></tr>
      </table>
      <p>Fermentation itself makes no ATP; it keeps glycolysis going. With O<sub>2</sub>, the same glucose gives about ${M.ATP_TOTAL} ATP, ${M.AEROBIC_FOLD} times as much. A fermenting cell must burn glucose far faster for the same ATP.</p>
      <p>Glycolysis is found in nearly every organism and needs no O<sub>2</sub> or membrane-bound organelle, evidence that it evolved early, before O<sub>2</sub> was in the atmosphere.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: 'Recycling NAD⁺',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [['rotor turns', (s.c / M.SYN.turn).toFixed(1)], ['ATP made', `${M.atpMade(s.c)}`], ['ATP per turn', `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: 'The organelle of photosynthesis in plants and algae. Inside its two-membrane envelope, stacks of thylakoids hold the light reactions; the fluid around them, the stroma, holds the Calvin cycle.', facts: () => [['makes', 'glucose, O₂'], ['uses', 'light, CO₂, H₂O']] },
  mitochondrion: { text: 'The organelle of aerobic respiration. The Krebs cycle runs in the matrix; the electron transport chain and ATP synthase sit in the folded inner membrane.', facts: () => [['makes', 'ATP, CO₂, H₂O'], ['uses', 'glucose, O₂'], ['ATP per glucose', `about ${M.ATP_TOTAL}`]] },
  sun: { text: 'Light is the energy input. It is not recycled: the energy ends up as heat, so the loop needs light continuously.', facts: () => [] },
  fuel: { text: 'The products of photosynthesis are the reactants of respiration.', facts: () => [['equation', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O']] },
  exhaust: { text: 'The products of respiration are the reactants of photosynthesis. The carbon atoms go round the loop.', facts: () => [] },
  atpOpen: { text: 'Respiration keeps part of glucose’s energy as ATP, which the cell spends on work: building molecules, pumping ions, moving.', facts: () => [['kept as ATP', `about ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: 'A protein folded into a shape with a pocket. It is not used up: after each reaction it takes another substrate.', facts: s => [['now', M.enzStage(M.enzU(s.c))], ['reactions catalyzed', `${M.turnovers(s.c)}`]] },
  site: { text: 'The active site: a pocket whose shape and side-chain charges match the substrate. On binding it closes slightly around it (induced fit).', facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: 'The substrate binds, is strained, and breaks into two products, which leave the site.', facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: 'A molecule of the wrong shape and charge cannot bind, so the enzyme does nothing to it. That is specificity.', facts: () => [] },
  uncat: { text: 'Without the enzyme the molecules must climb a high barrier; few at a time have the energy, so the reaction is slow.', facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: 'With the enzyme the barrier is lower, so many more molecules cross per second. Start and finish are the same.', facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ['faster by', sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: 'The free-energy change from reactants to products. Negative: the reaction releases energy. The enzyme does not change it.', facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: 'Below the optimum, warmer means faster collisions; above it, the enzyme denatures and the rate collapses.', facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} of maximum`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: 'Heat breaks the weak bonds that hold the protein’s folds. The active site loses its shape and can no longer bind the substrate.', facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: 'A protein-digesting enzyme of the stomach, where the pH is about 2.', facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: 'A protein-digesting enzyme of the small intestine, where the pH is about 8.', facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: 'With no inhibitor, the rate rises with [S] and levels off as the active sites fill.', facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: 'A competitive inhibitor: slower at low [S], but at high [S] the substrate wins the sites and the rate approaches the same Vmax.', facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: 'A noncompetitive inhibitor: a fraction of the enzymes is disabled whatever [S] is, so the top is lower.', facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ['Vmax', `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: 'The inhibitor resembles the substrate and occupies the active site. When it lets go, a substrate can get in: the two compete.', facts: () => [] },
  nonEnz: { text: 'The inhibitor binds an allosteric site, away from the active site, and the enzyme changes shape. The substrate no longer fits.', facts: () => [] },
  atp: { text: 'Adenosine triphosphate. Its three phosphates repel each other; moving the last one to another molecule releases energy.', facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ['ATP → ADP + Pᵢ', `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: 'Glutamate takes ATP’s phosphate; ammonia then replaces it, giving glutamine.', facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: 'On its own the reaction needs energy (ΔG > 0) and does not go.', facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: 'Hydrolysing ATP releases energy (ΔG < 0).', facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: 'Coupled, the ΔGs add. The sum is negative, so the coupled reaction goes.', facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: 'The thylakoid membrane: a phospholipid bilayer that H⁺ cannot cross, except through ATP synthase. That is what lets a gradient build.', facts: () => [['lumen pH', `≈ ${M.PH_THY.lumen}`], ['stroma pH', `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: 'Photosystem II: pigments absorb light and excite electrons, which leave for the chain. It takes electrons back from water, releasing O₂ and H⁺ into the lumen.', facts: () => [['gives', 'excited electrons, O₂, H⁺']] },
  cyt: { text: 'The cytochrome complex passes electrons from PS II toward PS I and uses their energy to pump H⁺ into the lumen.', facts: () => [] },
  psi: { text: 'Photosystem I absorbs light again and re-excites the electrons, enough to reduce NADP⁺.', facts: () => [] },
  ndpr: { text: 'NADP⁺ reductase puts two electrons and an H⁺ onto NADP⁺, making NADPH on the stroma side.', facts: () => [] },
  synthT: { text: 'ATP synthase: H⁺ flowing down their gradient, from lumen to stroma, turn the rotor; the turning stalk makes ATP in the head.', facts: syn },
  eT: { text: 'Electrons from water: excited by light at PS II, along the chain, excited again at PS I, to NADP⁺.', facts: () => [['from', 'H₂O'], ['to', 'NADP⁺ → NADPH']] },
  hT: { text: 'H⁺ build up in the lumen, from the cytochrome pump and from water splitting. They can return only through ATP synthase.', facts: () => [['more H⁺ in the lumen', `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: 'Light absorbed by chlorophyll and the accessory pigments.', facts: () => [] },
  waterT: { text: 'PS II splits water to replace its lost electrons. The O₂ released by photosynthesis comes from water, not from CO₂.', facts: () => [['2 H₂O →', '4 H⁺ + 4 e⁻ + O₂']] },
  nadphT: { text: 'NADPH, the reduced electron carrier, goes to the Calvin cycle with ATP.', facts: () => [] },
  cycle: { text: 'The Calvin cycle in the stroma. Carbon skeletons go round: 5-carbon acceptors take CO₂, become 3-carbon sugars, and are rebuilt.', facts: () => [['per G3P', `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: 'Rubisco fixes CO₂: it attaches it to the 5-carbon acceptor. It is probably the most abundant protein on Earth.', facts: () => [] },
  co2in: { text: 'CO₂ from the air, through the stomata, into the stroma.', facts: () => [['per glucose', `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: 'ATP and NADPH from the light reactions pay for the reduction and the regeneration.', facts: () => [['ATP per glucose', `${M.PER_GLUCOSE.atp}`], ['NADPH per glucose', `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: 'G3P: the three-carbon sugar the cycle exports. Two make a glucose; it also builds sucrose, starch, amino acids and lipids.', facts: () => [] },
  membK: { text: 'The outer and inner mitochondrial membranes. Pyruvate is transported across both into the matrix.', facts: () => [] },
  glycolysis: { text: 'Glycolysis splits glucose (6 C) into two pyruvate (3 C each) in the cytosol: 2 ATP in, 4 out, 2 NADH.', facts: s => { const v = M.respTally(M.respU(s.c)); return [['net ATP so far', `${v.atp}`], ['NADH so far', `${v.nadh}`]]; } },
  oxid: { text: 'Each pyruvate loses one carbon as CO₂, and the 2-carbon acetyl group that remains enters the Krebs cycle as acetyl-CoA.', facts: () => [['per glucose', '2 CO₂, 2 NADH']] },
  krebs: { text: 'The acetyl group joins a 4-carbon acceptor; round the cycle, two carbons leave as CO₂ and the acceptor is rebuilt. Once per acetyl-CoA, twice per glucose.', facts: s => { const v = M.respTally(M.respU(s.c)); return [['ATP so far', `${v.atp}`], ['NADH so far', `${v.nadh}`], ['FADH₂ so far', `${v.fadh2}`], ['CO₂ so far', `${v.co2}`]]; } },
  membM: { text: 'The inner mitochondrial membrane, impermeable to H⁺ except through ATP synthase.', facts: () => [] },
  cI: { text: 'Complex I takes two electrons from NADH and pumps H⁺ out of the matrix.', facts: () => [] },
  cII: { text: 'Complex II takes electrons from FADH₂ but pumps no H⁺, which is why FADH₂ yields less ATP than NADH.', facts: () => [['ATP per FADH₂', `≈ ${M.RESP.perFADH2}`], ['ATP per NADH', `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: 'Complex III passes electrons on and pumps H⁺.', facts: () => [] },
  cIV: { text: 'Complex IV passes the electrons to O₂, which with H⁺ becomes water, and pumps H⁺. Cyanide blocks it, and the whole chain stops.', facts: () => [] },
  synthM: { text: 'ATP synthase: H⁺ flowing back into the matrix turn the rotor, and the head makes ATP from ADP and Pᵢ.', facts: syn },
  eM: { text: 'Electrons from NADH (at complex I) and FADH₂ (at complex II), down the chain to O₂.', facts: () => [] },
  hM: { text: 'H⁺ pumped into the intermembrane space. Their return through ATP synthase makes most of the cell’s ATP.', facts: () => [] },
  oxygen: { text: 'O₂ is the final electron acceptor. Without it electrons have nowhere to go, the chain backs up, and pumping stops.', facts: () => [] },
  nadhM: { text: 'The loaded carriers from glycolysis, pyruvate oxidation and the Krebs cycle.', facts: () => [['NADH per glucose', `${M.NADH_TOTAL}`], ['FADH₂ per glucose', `${M.FADH2_TOTAL}`]] },
  mitoM: { text: 'The membrane above is a small patch of one crista.', facts: () => [] },
  fermGly: { text: 'Glycolysis still runs without O₂, making 2 ATP per glucose, as long as NAD⁺ is available.', facts: () => [['ATP per glucose', `${M.FERM.atp}`]] },
  fermStation: { text: 'Fermentation: pyruvate takes NADH’s electrons, becoming lactate (or, in yeast, ethanol and CO₂).', facts: () => [['ATP made here', '0']] },
  nadLoop: { text: 'The same NAD⁺ molecules go round: loaded in glycolysis, emptied in fermentation. Without the loop glycolysis would stop.', facts: () => [] },
  yieldBars: { text: 'ATP per glucose, fermentation against aerobic respiration.', facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
