// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Phase diagrams', sub: 'the lever rule, eutectics and steel',
    body: `
      <p class="lede">Melt copper and nickel together and cool them. For a while the pot holds solid and liquid at once, and they don’t have the same composition. A phase diagram says exactly what is there.</p>
      <p>The figure cools a copper–nickel alloy. Its point (red) drops through the diagram; as it crosses into the middle region, grains of solid appear in the liquid (the disc on the right, a view down a microscope) and grow until the liquid is gone.</p>
      <p>A <b>phase diagram</b> maps which phases are stable at each temperature and composition. From it you can read which phases are present, what each one is made of, and how much there is of each. Those three answers decide the microstructure, and the microstructure decides the properties. This chapter reads three diagrams: an alloy that mixes completely (copper–nickel), one with a eutectic (lead–tin, solder), and the most important of all, iron–carbon, the diagram of steel.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: 'An alloy cooling through a phase diagram',
  },
  {
    kicker: '5.1', title: 'Phases and solubility', sub: 'how much can dissolve, and what a phase is',
    body: `
      <p class="lede">Stir sugar into water and at first it all dissolves. Past a point, the extra sugar sits on the bottom. That point is the <b>solubility limit</b>.</p>
      <p>A <b>component</b> is a pure substance an alloy is made of (copper and nickel; sugar and water). A <b>phase</b> is a uniform part of the system, with the same structure and composition throughout, separated from other phases by a boundary. Syrup is one phase; syrup with solid sugar at the bottom is two.</p>
      <p>The solubility limit depends on temperature. Sucrose in water dissolves to ${f(M.SUGAR20, 1)} wt% at 20 °C and ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt% at 100 °C (red line). The figure cools a 72 wt% mixture: above the line it is all syrup, and once it cools below about ${f(M.SUGAR_72, 0)} °C, solid sugar comes out.</p>
      <p>A system is in <b>equilibrium</b> when its free energy is as low as it can be and nothing changes with time. Phase diagrams show equilibrium; real processing often runs too fast to reach it, a point that comes back with steel in 5.9.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: 'The solubility limit of sugar in water',
  },
  {
    kicker: '5.2', title: 'Isomorphous systems', sub: 'copper and nickel mix in every proportion',
    body: `
      <p class="lede">Copper and nickel dissolve in each other completely, as liquids and as solids. Both are FCC, their atoms are nearly the same size, and their electronegativities and valences are close (the Hume-Rothery rules of Chapter 2). A diagram like theirs, with one solid phase across the whole range, is <b>isomorphous</b>.</p>
      <p>Temperature runs up the side, composition along the bottom, from pure copper (melting at ${C.tmCu} °C) to pure nickel (${C.tmNi} °C). Two lines divide it:</p>
      <ul><li>above the <b>liquidus</b>, the alloy is all liquid, L;</li>
        <li>below the <b>solidus</b>, it is all solid α, a substitutional solid solution;</li>
        <li>between them (red), solid and liquid coexist: α + L.</li></ul>
      <p>A pure metal melts at one temperature; an alloy melts over a range. The ${C.c0} wt% Ni alloy in the figure starts to solidify at about ${f(M.CUNI_TL, 0)} °C, where it meets the liquidus, and is fully solid at about ${f(M.CUNI_TS, 0)} °C, at the solidus.</p>
      <p>Cooled slowly, each grain evens out its composition by diffusion as it grows. Cooled fast, the centers of the grains stay richer in nickel than their edges: a <b>cored</b> structure, which may melt early at the boundaries when reheated.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: 'The copper–nickel phase diagram',
  },
  {
    kicker: '5.3', title: 'The lever rule', sub: 'what each phase is made of, and how much of each',
    body: `
      <p class="lede">In a single-phase region the answer is simple: the phase has the alloy’s composition. In a two-phase region, draw a <b>tie line</b>.</p>
      <p>A tie line is the horizontal line at the temperature of interest, across the two-phase region. Where it meets the boundaries on either side, read the compositions of the two phases (blue). For the ${C.c0} wt% Ni alloy at ${C.tie} °C, the liquid holds <i>C</i><sub>L</sub> = ${C.cL} wt% Ni and the solid <i>C</i><sub>α</sub> = ${C.cA} wt% Ni.</p>
      <p>The amounts come from the <b>lever rule</b>. Treat the tie line as a lever balanced at the alloy’s composition <i>C</i><sub>0</sub>: each phase’s fraction is the length of the lever on the <i>opposite</i> side, over the whole length.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>So at ${C.tie} °C the alloy is ${pc(M.CUNI_W.a)} liquid and ${pc(M.CUNI_W.b)} solid, by mass. The rule follows from conserving each element: the nickel in the two phases must add up to the nickel in the alloy.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: 'A tie line at 1250 °C',
  },
  {
    kicker: '5.4', title: 'Binary eutectic systems', sub: 'lead and tin, and solder',
    body: `
      <p class="lede">Lead and tin don’t mix completely as solids. Lead dissolves a little tin (the α phase), tin a little lead (β), and in between the solid is a mixture of the two.</p>
      <p>The lead–tin diagram has three single-phase regions (L, α, β) and three two-phase regions (α + L, β + L, α + β). The <b>solvus</b> lines bound how much each solid can dissolve: α holds at most ${P.aMax} wt% Sn, at ${P.tE} °C, and less as it cools.</p>
      <p>The liquidus lines fall from both melting points (lead ${P.tmPb} °C, tin ${P.tmSn} °C) and meet at the <b>eutectic point</b> (red), ${P.cE} wt% Sn and ${P.tE} °C. A liquid of that composition freezes at one temperature, lower than either metal, into both solids at once:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>That low, sharp melting point is why lead–tin solders were made near the eutectic composition.</p>
      <p><b>Example.</b> A ${X.c0} wt% Sn alloy at ${X.t} °C lies in α + β. The tie line gives <i>C</i><sub>α</sub> = ${X.cA} and <i>C</i><sub>β</sub> = ${X.cB} wt% Sn, so</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: 'The lead–tin phase diagram',
  },
  {
    kicker: '5.5', title: 'Eutectic microstructures', sub: 'layers, and primary grains',
    body: `
      <p class="lede">At the eutectic, liquid becomes two solids of very different compositions at once. Lead and tin atoms only have to move a short way, so the two solids grow side by side as thin alternating layers: the <b>eutectic structure</b>.</p>
      <p>An alloy with less tin than the eutectic (<b>hypoeutectic</b>) cools differently. Follow the ${X.c0} wt% Sn alloy in the figure:</p>
      <ul><li>above about ${f(M.liqA(X.c0), 0)} °C it is all liquid;</li>
        <li>crossing the liquidus, grains of α start to form (red). As they grow, the liquid around them gets richer in tin, sliding down the liquidus toward the eutectic;</li>
        <li>just above ${P.tE} °C the remaining liquid has the eutectic composition, and at ${P.tE} °C it all freezes into layers of α and β.</li></ul>
      <p>The result is <b>primary α</b> (also called proeutectic α) surrounded by eutectic. The lever rule just above the eutectic temperature gives the amounts, using ${P.aMax} and ${P.cE} wt% Sn as the ends:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>An alloy richer in tin than the eutectic (<b>hypereutectic</b>) does the same with primary β.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: 'Primary α in a eutectic',
  },
  {
    kicker: '5.6', title: 'The iron–carbon system', sub: 'ferrite, austenite and cementite',
    body: `
      <p class="lede">Steel and cast iron are iron with carbon. Their phase diagram is the most important in engineering.</p>
      <p>Pure iron changes crystal structure as it heats: BCC <b>ferrite</b> (α) up to ${F.a3Fe} °C, FCC <b>austenite</b> (γ) up to ${F.d} °C, BCC δ-ferrite again up to its melting point, ${F.tmFe} °C. Carbon fits into the gaps between iron atoms (interstitially), far better in FCC austenite (up to ${F.gMax} wt% C, at ${F.tEt} °C) than in BCC ferrite (at most ${F.aMax} wt%, at ${F.tEd} °C).</p>
      <p>Carbon beyond what the iron can dissolve forms <b>cementite</b>, iron carbide Fe<sub>3</sub>C, ${F.cFe3C} wt% C: very hard and brittle. The diagram is drawn from pure iron to Fe<sub>3</sub>C, and has two invariant points:</p>
      <ul><li>a <b>eutectic</b> at ${F.cEt} wt% C and ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li>a <b>eutectoid</b> (red) at ${F.cEd} wt% C and ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Here a <i>solid</i> turns into two other solids.</li></ul>
      <p>Iron alloys with up to ${F.gMax} wt% C are <b>steels</b> (most have under 1 wt%); from ${F.gMax} to ${F.cFe3C} wt% C they are <b>cast irons</b>.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: 'The iron–iron carbide phase diagram',
  },
  {
    kicker: '5.7', title: 'Pearlite', sub: 'the eutectoid reaction in steel',
    body: `
      <p class="lede">Cool a steel of exactly ${F.cEd} wt% C through ${F.tEd} °C and its austenite turns into two phases at once, in plates.</p>
      <p>Austenite with ${F.cEd} wt% C becomes ferrite with almost none (${F.aMax} wt%) and cementite with ${F.cFe3C} wt%. The carbon has to sort itself out, and it does so by short hops at the growth front: alternating plates of ferrite (paper) and cementite (red) grow together into the austenite. The layered structure is <b>pearlite</b>; under a microscope it shimmers like mother-of-pearl.</p>
      <p>The lever rule across the eutectoid gives its makeup:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>About ${pc(1 - M.PEARL_C)} ferrite, so the ferrite plates are about eight times thicker than the cementite ones. Pearlite combines ductile ferrite with hard cementite: stronger than ferrite, more ductile than cementite. Cooled slowly it forms thick plates (coarse pearlite); faster, thin ones (fine pearlite), which is stronger and harder.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: 'Pearlite growing into austenite',
  },
  {
    kicker: '5.8', title: 'Hypoeutectoid and hypereutectoid steels', sub: 'proeutectoid ferrite or cementite, then pearlite',
    body: `
      <p class="lede">Most steels have less carbon than the eutectoid. They form some ferrite first, then pearlite.</p>
      <p>Follow the ${M.FEC_C0} wt% C steel in the figure. All austenite above about ${f(M.a3At(M.FEC_C0), 0)} °C, it crosses into α + γ: ferrite grains form at the austenite grain boundaries (red), and the remaining austenite gets richer in carbon. Just above ${F.tEd} °C that austenite has ${F.cEd} wt% C, and at ${F.tEd} °C it becomes pearlite. The ferrite formed first is <b>proeutectoid ferrite</b>.</p>
      <p>The amounts, from the lever rule just below ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Counting all the ferrite (in the pearlite too) against all the cementite, a tie line from ${F.aMax} to ${F.cFe3C} wt% C gives ${pc(M.TOT_A)} ferrite and ${pc(M.TOT_C)} cementite.</p>
      <p>A <b>hypereutectoid</b> steel, with more than ${F.cEd} wt% C, forms <b>proeutectoid cementite</b> along the austenite grain boundaries first. At ${M.FEC_C1} wt% C that is (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} of the steel, and the rest becomes pearlite. More carbon means more cementite: harder and stronger, less ductile.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: 'Proeutectoid ferrite and pearlite',
  },
  {
    kicker: '5.9', title: 'Heat treating steel', sub: 'time, temperature and martensite',
    body: `
      <p class="lede">The phase diagram says what forms given time. Heat treatment is about not giving it time.</p>
      <p>An <b>isothermal transformation diagram</b> (TTT, for time–temperature–transformation) is made by quenching small samples of austenite to a temperature, holding them there, and timing the transformation. On a log time scale the start (red) and finish curves are shaped like a C. Just under ${M.TTT.tE} °C the transformation is slow, because the drive to transform is small; at low temperature it is slow because carbon diffuses slowly. It is fastest at the <b>nose</b> between. (The curves here are hypothetical, shaped like a eutectoid steel’s.)</p>
      <ul><li>Held above the nose (red path, ${M.HOLD.t} °C), austenite becomes <b>coarse pearlite</b>; held just above the nose, <b>fine pearlite</b>.</li>
        <li>Held below the nose it becomes <b>bainite</b>: fine needles of ferrite with cementite particles.</li>
        <li><b>Quenched</b> past the nose (blue) to below <i>M</i><sub>s</sub>, there is no time to diffuse. The FCC austenite shears into <b>martensite</b>, a body-centered tetragonal iron with all the carbon trapped inside. The change needs no diffusion and happens almost instantly.</li></ul>
      <p>Martensite is the hardest and strongest microstructure of a steel, and the most brittle. So it is <b>tempered</b>: reheated to between 250 and 650 °C, where fine cementite particles precipitate. <b>Tempered martensite</b> gives up a little strength for much more ductility and toughness, and is how most high-strength steel parts are used.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: 'An isothermal transformation diagram',
  },
];

export const PLATES = {
  limit: { text: 'The solubility limit of sucrose in water: the most that dissolves at each temperature.', facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: 'Below the limit: one phase, syrup. All the sugar is dissolved.', facts: () => [] },
  twophase: { text: 'Above the limit: two phases, a saturated syrup and solid sugar.', facts: () => [] },
  mixture: { text: 'A mixture of 72 wt% sugar, cooling. It is clear syrup while hot and drops solid sugar once it passes the limit.', facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ['limit there', `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: 'The liquidus (upper) and solidus (lower) of copper–nickel, drawn through the textbook tie line at 1250 °C.', facts: () => [['Cu melts', `${C.tmCu} °C`], ['Ni melts', `${C.tmNi} °C`]] },
  alphaL: { text: 'The two-phase region α + L: an alloy here is part solid, part liquid.', facts: () => [['at ' + C.c0 + ' wt% Ni', `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `A copper alloy with ${C.c0} wt% nickel, cooling slowly from the melt.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: 'The tie line across α + L at the alloy’s temperature. Its ends give the phases’ compositions; the lever rule gives their amounts.', facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: 'The alloy under a microscope: solid α grains (red) growing in the liquid until it is used up.', facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: 'The lead–tin diagram: liquidus lines falling to the eutectic, solidus lines, and the solvus lines that bound how much α and β can dissolve.', facts: () => [['Pb melts', `${P.tmPb} °C`], ['Sn melts', `${P.tmSn} °C`], ['α max', `${P.aMax} wt% Sn`], ['β min', `${P.bMax} wt% Sn`]] },
  eutectic: { text: 'The eutectic point: the lowest melting point of any lead–tin alloy. The isotherm through it runs from α’s to β’s solubility limit.', facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `The ${X.c0} wt% Sn alloy of 5.4 and 5.5, cooling from the melt.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: 'Under a microscope: primary α grains (red), and after 183 °C the eutectic around them, fine layers of α and β (dark).', facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: 'The iron–iron carbide diagram, drawn as straight lines between its key points; the small δ-ferrite corner at the top left is left out.', facts: () => [['α max C', `${F.aMax} wt%`], ['γ max C', `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: 'The eutectoid: austenite of this composition turns into ferrite and cementite at one temperature.', facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: 'The austenite (γ) field: FCC iron with carbon dissolved. Steels are heated into it before heat treatment.', facts: () => [['α ↔ γ, pure Fe', `${F.a3Fe} °C`], ['γ max C', `${F.gMax} wt% at ${F.tEt} °C`]] },
  steel: { text: `A ${M.FEC_C0} wt% C steel cooling slowly from the austenite.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: 'Under a microscope: proeutectoid ferrite (red) forms first, then the remaining austenite turns to pearlite (dark layers).', facts: () => [['ferrite first', f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: 'Austenite of the eutectoid composition, just below 727 °C, where it is no longer stable.', facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: 'Ferrite plates: BCC iron holding almost no carbon.', facts: () => [['in pearlite', pc(1 - M.PEARL_C)]] },
  cementite: { text: 'Cementite plates, Fe₃C: hard and brittle, carrying nearly all the carbon.', facts: () => [['in pearlite', pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: 'Carbon atoms hopping a short way at the growth front, out of the new ferrite and into the new cementite.', facts: () => [] },
  start: { text: 'The start curve: when the transformation begins, at each holding temperature. Hypothetical.', facts: () => [['nose', `${M.TTT.nose} °C, about ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: 'The finish curve: the time at which the transformation is complete.', facts: () => [] },
  ms: { text: 'The martensite start temperature (solid) and the temperature at which it is 90% done (faint). Hypothetical values.', facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: 'The eutectoid temperature: above it, austenite is stable and nothing transforms.', facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: 'A quench: cooled fast enough to miss the nose, then below M_s. The result is martensite.', facts: () => [] },
  hold: { text: 'Cooled to 650 °C and held: the steel crosses the start and then the finish curve, and becomes coarse pearlite.', facts: () => [['starts after', `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ['done after', `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
