// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'Plant transport and water potential', sub: 'xylem, phloem and the pull of evaporation',
    body: `
      <p class="lede">A plant has no heart, yet it lifts water from its roots to leaves tens of meters up and sends sugar wherever it is needed.</p>
      <p>Two tissues do the carrying. <b>Xylem</b> takes water and mineral ions up from the roots (blue in the figure). <b>Phloem</b> takes sugar, as sucrose, from where it is made or stored to where it is used (red), up to the growing bud and down to the roots.</p>
      <p>Neither uses a pump in the animal sense. Water is pulled up from the top, by evaporation from the leaves. Sap in the phloem is pushed from the top, by the pressure that builds where sugar is loaded.</p>
      <p>This chapter follows water through the xylem, the leaf and the tissues of stem and root; then sugar through the phloem; then <b>water potential</b>, the quantity that decides which way water moves in every case.</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: 'Water up, sugar both ways',
  },
  {
    kicker: 'B3.2 · IB Biology', title: 'Xylem vessels', sub: 'dead tubes built for water under tension',
    body: `
      <p class="lede">A xylem vessel is a column of cells that have died and emptied, leaving their walls as one long pipe.</p>
      <table class="data">
        <tr><th>feature</th><th>why it helps</th></tr>
        <tr><td>end walls dissolved</td><td>one continuous tube from root to leaf, so the water column is unbroken</td></tr>
        <tr><td>no cytoplasm or nucleus (dead)</td><td>nothing in the way of the flow; no energy is used by the vessel itself</td></tr>
        <tr><td>walls thickened with <b>lignin</b> in rings or spirals</td><td>stiff: the walls do not collapse inward when the water is under tension; rings and spirals still let a young stem stretch</td></tr>
        <tr><td><b>pits</b>: gaps in the lignin</td><td>water passes sideways to the next vessel and out to the leaf cells</td></tr>
        <tr><td>narrow: about ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm across</td><td>adhesion to the wall supports more of the column in a narrow tube</td></tr>
      </table>
      <p>Lignin is a hard, waterproof polymer laid down in the cellulose wall. It is what makes wood woody.</p>
      <p>Flow in the xylem is one way: up, from roots to leaves. In the figure the column (blue) rises through ${M.XYL.elements} vessel elements, past the rims where their end walls used to be.</p>
      <p>Conifers and ferns carry water in <b>tracheids</b> instead: narrower dead cells with tapering, pitted ends, so water passes from one to the next through pits.</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: 'A xylem vessel, cut open',
  },
  {
    kicker: 'B3.2 · IB Biology', title: 'Transpiration', sub: 'the leaf loses water to gain carbon dioxide',
    body: `
      <p class="lede"><b>Transpiration</b> is the loss of water vapor from the leaves and stems of a plant. It is the price of photosynthesis: the stomata that let CO<sub>2</sub> in also let water out.</p>
      <p>Inside the leaf, water <b>evaporates</b> from the moist cell walls of the spongy mesophyll into the air spaces. The air spaces are saturated, the outside air usually is not, so vapor <b>diffuses</b> out through the open stomata. Water drawn from the xylem in the veins, through the cell walls, replaces it.</p>
      <p>The waxy <b>cuticle</b> stops most evaporation from the rest of the surface. <b>Guard cells</b> open and close each stoma, wider in light, shut in drought (the figure’s stoma opens and narrows).</p>
      <table class="data">
        <tr><th>factor</th><th>rate</th><th>because</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} increases</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Measuring it.</b> A <b>potometer</b> measures the water a cut shoot takes up, which is close to the water it loses. An air bubble in a capillary tube moves as water is drawn in.</p>
      <p><b>Example.</b> The bubble moves ${M.POTO.dist} mm in ${M.POTO.min} minutes along a capillary of radius ${M.POTO.r} mm. The volume taken up is a cylinder:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>so the rate is ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) per minute. Repeating with a fan, a lamp or a plastic bag over the shoot tests each factor.</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: 'A leaf in section',
  },
  {
    kicker: 'B3.2 · IB Biology', title: 'Cohesion and tension', sub: 'water pulled up from the top',
    body: `
      <p class="lede">Evaporation in the leaf pulls on the water in the xylem, and the pull reaches all the way down to the roots, because water holds together.</p>
      <p><b>Tension.</b> As water evaporates from the leaf cell walls, more is drawn out of the xylem to replace it. The water in the xylem is put under <b>tension</b>: a negative pressure, a pull.</p>
      <p><b>Cohesion.</b> Water molecules are polar and form hydrogen bonds with one another, so the column holds together and the pull is passed down it. The figure’s chain of molecules is hauled up one spacing every ${M.COH.run} s.</p>
      <p><b>Adhesion.</b> Water also hydrogen-bonds to the hydrophilic cellulose and lignin of the walls, which helps hold the column up and draws water through the walls of leaf cells.</p>
      <p>The plant spends no ATP on this: the energy is the Sun’s, evaporating water. The lignified walls matter here, since under tension a soft tube would be sucked flat.</p>
      <p>Water potential, Ψ (the chapter’s last page), falls at every step from soil to air, and water moves down that slope:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>air, ${Math.round(M.RH * 100)}% humidity</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>The biggest drop is from leaf to air, which is why evaporation drives the flow. (The soil to leaf values are typical; the air’s is computed from its humidity.)</p>
      <p><b>How hard a pull?</b> Holding up a column of water takes ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa for each 100 m (1 MPa holds ${r0(M.MPA_HEIGHT)} m). The tallest living tree, about ${M.TREE} m, needs a tension of at least ${f(M.TREE_MPA)} MPa at its top just against gravity.</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: 'A column held by cohesion',
  },
  {
    kicker: 'B3.2 · IB Biology', title: 'The stem in section', sub: 'a ring of vascular bundles',
    body: `
      <p class="lede">Cut a young stem of a dicot (a broad-leaved flowering plant) across, and the xylem and phloem lie together in <b>vascular bundles</b>, arranged in a ring.</p>
      <table class="data">
        <tr><th>tissue</th><th>where</th><th>job</th></tr>
        <tr><td>epidermis</td><td>the outer layer, one cell thick</td><td>protection; a waxy cuticle cuts water loss</td></tr>
        <tr><td>cortex</td><td>between epidermis and bundles</td><td>packing, support, storage</td></tr>
        <tr><td>phloem</td><td>the outer side of each bundle</td><td>carries sap: sucrose, amino acids</td></tr>
        <tr><td>cambium</td><td>between phloem and xylem</td><td>dividing cells that make new xylem and phloem</td></tr>
        <tr><td>xylem</td><td>the inner side of each bundle</td><td>carries water and ions up; its lignin also supports the stem</td></tr>
        <tr><td>pith</td><td>the center</td><td>packing and storage</td></tr>
      </table>
      <p>The figure has ${M.STEM.bundles} bundles: xylem blue, phloem red. Water rises out of the xylem; sap in the phloem moves both ways.</p>
      <p>A ring of bundles near the outside resists bending, as a hollow tube does. In a root the arrangement is different: the xylem is in the middle (next page), which resists pulling.</p>
      <p><b>Drawing a plan diagram.</b> Show the outlines of the tissues only, not individual cells; keep the proportions; draw clear single lines and label with ruled lines.</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: 'A dicot stem, transverse section',
  },
  {
    kicker: 'B3.2 · IB Biology HL', title: 'Roots and root pressure', sub: 'pumping ions to push water up',
    body: `
      <p class="lede">A root takes in water and mineral ions from the soil. It can also push water up the xylem from below: <b>root pressure</b>.</p>
      <p><b>The root in section.</b> The <b>epidermis</b> grows <b>root hairs</b>, long thin extensions that multiply the surface touching the soil water. Inside is a wide <b>cortex</b>. Then a ring of <b>endodermis</b>, whose waterproof Casparian strip forces water and ions to pass through its cells, which control what enters. In the center the <b>xylem</b> forms a star, with <b>phloem</b> between its arms.</p>
      <p><b>Uptake.</b> Mineral ions such as nitrate and potassium are taken into the root hair cells by active transport, against their concentration gradient, using ATP. That lowers the water potential inside, so water follows by osmosis.</p>
      <p><b>Root pressure.</b> Cells round the xylem actively pump mineral ions into it. The xylem sap now has a lower water potential than the cells around it, so water moves in by osmosis. The water has only one way to go, up, so it builds a positive pressure.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Root pressure matters when transpiration is slow: at night, in very humid air, and in spring before the leaves open. It can push water out of leaf edges as drops (<b>guttation</b>).</p>
      <p>A typical root pressure of ${M.ROOT.pressure} MPa could hold a column only ${r0(M.ROOT_H)} m high, ignoring friction. Tall trees depend on cohesion and tension.</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: 'A dicot root, transverse section',
  },
  {
    kicker: 'B3.2 · IB Biology HL', title: 'Phloem', sub: 'sieve tubes and companion cells',
    body: `
      <p class="lede">Phloem carries sugars and other organic compounds in a living tube, made of two kinds of cell working as a pair.</p>
      <p><b>Sieve tube elements</b> join end to end into sieve tubes. Each is alive, but at maturity it has lost its nucleus, ribosomes and most organelles, keeping a thin layer of cytoplasm against the wall. That leaves the lumen open for sap to flow.</p>
      <p>Their end walls are <b>sieve plates</b>, perforated by large pores. Sap flows through the pores from one element to the next. When the phloem is damaged, the pores are quickly sealed (with the polysaccharide callose), so sap is not lost.</p>
      <p>Each sieve tube element has a <b>companion cell</b> beside it. The companion cell keeps its nucleus, ribosomes and many mitochondria, and supplies the sieve tube element with proteins and ATP. Its mitochondria power the <b>active loading</b> of sucrose.</p>
      <p>The two are joined by many <b>plasmodesmata</b>, channels through the wall where their cytoplasm is continuous, so sucrose and proteins pass between them.</p>
      <table class="data">
        <tr><th></th><th>xylem vessel</th><th>sieve tube</th></tr>
        <tr><td>cells</td><td>dead</td><td>living, no nucleus</td></tr>
        <tr><td>end walls</td><td>gone</td><td>sieve plates</td></tr>
        <tr><td>carries</td><td>water, mineral ions</td><td>sucrose, amino acids, hormones</td></tr>
        <tr><td>direction</td><td>up only</td><td>up or down, source to sink</td></tr>
        <tr><td>driven by</td><td>tension (and root pressure)</td><td>pressure from active loading</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: 'Sieve tubes and companion cells',
  },
  {
    kicker: 'B3.2 · IB Biology HL', title: 'Translocation', sub: 'mass flow from source to sink',
    body: `
      <p class="lede"><b>Translocation</b> is the movement of sap through the phloem, from a <b>source</b>, where sugar is made or released, to a <b>sink</b>, where it is used or stored.</p>
      <p>Sources: photosynthesizing leaves, and storage organs (a potato tuber, a beet root) when they release their store. Sinks: roots, growing shoots, flowers, fruits, seeds, and storage organs while they fill. A tuber is a sink in summer and a source the next spring.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>At the source</b> companion cells pump H<sup>+</sup> out with ATP; H<sup>+</sup> flows back in through cotransporter proteins carrying sucrose with it, against its gradient. Sucrose passes into the sieve tubes through plasmodesmata. Its solute potential is very low, so water enters by osmosis from the nearby xylem, raising the pressure.</p>
      <p><b>At the sink</b> sucrose is unloaded and used in respiration or turned into starch. The water potential there rises, water leaves to the xylem, and the pressure is lower.</p>
      <p>The sap moves by <b>mass flow</b> from high pressure to low, carrying everything dissolved in it. Illustrative values, in MPa:</p>
      <table class="data">
        <tr><th>phloem</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>xylem next to it</th></tr>
        <tr><td>source end</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>sink end</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>At the source the phloem’s Ψ (${f(M.SRC_PSI, 1)}) is below the xylem’s (${f(M.SRC.xylem, 1)}), so water enters; at the sink it is above (${f(M.SNK_PSI, 1)} against ${f(M.SNK.xylem, 1)}), so water leaves. The pressure difference driving the flow is ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Rate.</b> A leaf given <sup>14</sup>CO<sub>2</sub> makes labelled sucrose; the label is detected ${M.TRACER.dist} m down the stem ${M.TRACER.min} minutes later: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m per hour. Aphids, whose mouthparts tap a single sieve tube, show that the sap is under pressure: cut from a feeding aphid, the stylet keeps oozing sap.</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: 'Source, phloem, sink',
  },
  {
    kicker: 'D2.3 · IB Biology', title: 'Osmosis and tonicity', sub: 'water moves toward more solute',
    body: `
      <p class="lede">Water is a solvent: polar and charged solutes dissolve in it because water molecules cluster round them, held by hydrogen bonds or attracted to their charge (<b>solvation</b>).</p>
      <p><b>Osmosis</b> is the net movement of water across a partially permeable membrane, from a region of lower solute concentration to one of higher. Solutes that cannot cross the membrane decide the direction.</p>
      <p>Compared with a cell, a solution is <b>hypotonic</b> (lower solute concentration: water enters the cell), <b>isotonic</b> (the same: no net movement) or <b>hypertonic</b> (higher: water leaves). In the figure the bath swings from ${M.TON.lo} M to ${M.TON.hi} M around the cells’ ${M.TON.C0} M.</p>
      <table class="data">
        <tr><th></th><th>hypotonic</th><th>hypertonic</th></tr>
        <tr><td>cell without a wall (red blood cell)</td><td>swells and may burst</td><td>shrinks and crinkles</td></tr>
        <tr><td>cell with a wall (plant cell)</td><td>swells until the wall pushes back: <b>turgid</b></td><td>the protoplast pulls away from the wall: <b>plasmolysis</b></td></tr>
      </table>
      <p>A plant cell in an isotonic solution is <b>flaccid</b>: no water gain, no push on the wall. Turgid cells hold up leaves and soft stems; a plant wilts when they go flaccid.</p>
      <p>Animal cells have no wall, so their surroundings must be kept isotonic: blood plasma and tissue fluid are regulated so cells neither swell nor shrink. Freshwater protists, always in hypotonic water, pump the excess out with contractile vacuoles.</p>
      <p><b>In medicine</b>, fluids that touch tissues are isotonic. Normal saline, ${M.SALINE}% NaCl, is ${f(M.SALINE_M, 3)} mol/L; each NaCl gives two ions, ${f(M.SALINE_OSM, 2)} mol/L of particles, about that of blood plasma. It is used for intravenous drips, rinsing wounds and eyes, and organs for transplant are kept in cold isotonic solution.</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: 'Two cells in a changing bath',
  },
  {
    kicker: 'D2.3 · IB Biology', title: 'Water movement in tissue', sub: 'potato cylinders in a sucrose series',
    body: `
      <p class="lede">A classic experiment finds the solute concentration that a plant tissue is in balance with.</p>
      <p><b>Method.</b> Cut equal cylinders of potato with a cork borer, blot them dry and weigh them. Put each in a different sucrose concentration for the same time at the same temperature, then blot and weigh again. Find the percentage change in mass:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Percentage change, not grams, because the cylinders start at slightly different masses. Use several cylinders at each concentration and take the mean.</p>
      <table class="data">
        <tr><th>sucrose (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>mean change (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Hypothetical class data.) In dilute solutions the tissue gains water by osmosis; in strong ones it loses water. The line of best fit is</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>It crosses zero at <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. A solution of that concentration is isotonic with the potato cells: no net water movement.</p>
      <p><b>Example.</b> A cylinder of ${f(M.POT_MASS)} g in ${M.POT.C[6]} M sucrose loses ${f(-M.POT.pct[6], 1)}% of its mass: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, leaving ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Controlled variables: the potato, the size of the cylinders, the time, the temperature and the blotting. Blotting too hard or too little is the commonest source of error.</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: 'Mass change against concentration',
  },
  {
    kicker: 'D2.3 · IB Biology HL', title: 'Water potential', sub: 'Ψ = Ψs + Ψp',
    body: `
      <p class="lede"><b>Water potential</b>, Ψ (psi), is the potential energy of water per unit volume, measured against pure water at atmospheric pressure, which is given Ψ = 0. Its unit is the kilopascal (kPa) or megapascal (MPa).</p>
      <p>Water always moves from higher water potential to lower. Two things set Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Solute potential</b> Ψ<sub>s</sub>: dissolved solutes bind water and lower its potential, so Ψ<sub>s</sub> is zero for pure water and negative for any solution; the more solute, the more negative. <b>Pressure potential</b> Ψ<sub>p</sub>: pressure raises it. It is positive in a turgid cell, where the wall pushes back on the contents; zero in a flaccid or plasmolyzed cell; negative in xylem under tension.</p>
      <p>In the figure the right arm holds ${M.OSM.C} M sucrose, with Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. With no pressure on it, its Ψ is below the pure water’s, and water crosses the membrane into it. Pressing on the piston raises its Ψ<sub>p</sub>; past ${r0(-M.OSM_PSIS)} kPa its Ψ is above zero and water is forced back out.</p>
      <p><b>Example 1.</b> A plant cell has Ψ<sub>s</sub> = ${M.EX1.psiS} kPa and Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, so Ψ = ${M.EX1_PSI} kPa. In a solution of Ψ = ${M.EX1.bath} kPa it loses water, since ${M.EX1_PSI} > ${M.EX1.bath}; it loses turgor until its Ψ falls to match.</p>
      <p><b>Example 2.</b> Cell A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, so Ψ = ${M.EX2_A} kPa. Cell B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, so Ψ = ${M.EX2_B} kPa. Water moves from A to B, although A holds more solute: its higher pressure potential outweighs that.</p>
      <p><b>From concentration.</b> Ψ<sub>s</sub> can be estimated as ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 for sucrose, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> in kelvins). At ${TK - 273} °C the potato’s isotonic ${f(M.POT_X0)} M sucrose gives</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>In that solution the cells are just at the point of plasmolysis, Ψ<sub>p</sub> = 0, so the tissue’s water potential is about ${r0(M.POT_PSI)} kPa.</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: 'Solute against pressure',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ['against the cells’ normal', M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: 'The stem carries xylem and phloem side by side in vascular bundles, between the roots and the leaves.', facts: () => [['xylem', 'water, ions: up'], ['phloem', 'sucrose: source to sink']] },
  leaves: { text: 'Leaves are where most water is lost (transpiration) and where sugar is made by photosynthesis: a source.', facts: () => [['loses', 'water vapor'], ['exports', 'sucrose']] },
  bud: { text: 'A growing bud is a sink: it uses sugar for respiration and growth faster than it can make its own.', facts: () => [['gets sugar from', 'the leaves, via phloem']] },
  roots: { text: 'Roots take up water and mineral ions from the soil, and are a sink for sugar, which they use or store.', facts: () => [['takes in', 'water, ions'], ['receives', 'sucrose']] },
  water: { text: 'Water enters the roots, rises in the xylem, and leaves the leaves as vapor.', facts: () => [['one loop', `${M.PLANT.run} s`]] },
  sugar: { text: 'Sucrose made in a leaf travels in the phloem to the sinks: here down to the root and up to the bud.', facts: () => [['moved by', 'mass flow under pressure']] },
  vessel: { text: 'A xylem vessel: cells that died and lost their contents and end walls, leaving one long tube of cellulose and lignin.', facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: 'Lignin, laid down in rings or spirals, stiffens the wall so it does not collapse inward under tension.', facts: () => [['rings per element (figure)', `${M.XYL.rings - 1}`]] },
  endwall: { text: 'Where one vessel element meets the next, the end wall has broken down, leaving only a rim.', facts: () => [['elements (figure)', `${M.XYL.elements}`]] },
  pits: { text: 'Pits: patches without lignin, where water passes sideways between vessels and out to other cells.', facts: () => [] },
  column: { text: 'The water column: continuous from root to leaf, held together by cohesion and pulled up from the top.', facts: () => [['moved by', 'tension from transpiration']] },
  flowup: { text: 'Flow in the xylem is one way only: up.', facts: () => [] },
  epid: { text: 'The epidermis and its waxy cuticle: almost waterproof, so water leaves mainly through the stomata.', facts: () => [] },
  palisade: { text: 'Palisade mesophyll: tall cells crammed with chloroplasts, the main site of photosynthesis.', facts: () => [] },
  spongy: { text: 'Spongy mesophyll: loosely packed cells with moist walls round large air spaces. Water evaporates from these walls.', facts: () => [] },
  vein: { text: 'A vein: xylem and phloem. The xylem brings water to replace what evaporates.', facts: () => [] },
  stoma: { text: 'A stoma: a pore between two guard cells, which open it in light (for CO₂) and close it when water is short.', facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% of widest`]] },
  vapor: { text: 'Water vapor diffuses from the saturated air spaces out through the stoma to the drier air outside.', facts: s => [['molecules out (since start)', `${M.vaporOut(s.c)}`]] },
  ctube: { text: 'The vessel: lignin keeps it from being sucked flat by the tension inside.', facts: () => [] },
  chain: { text: 'Cohesion: each water molecule is hydrogen-bonded to its neighbors, so the column holds together and transmits the pull.', facts: () => [['bond', 'hydrogen bond']] },
  adhesion: { text: 'Adhesion: water molecules also hydrogen-bond to the hydrophilic cellulose and lignin of the wall.', facts: () => [] },
  pull: { text: 'Tension, a negative pressure, set up by evaporation from the leaf cells: the transpiration pull.', facts: () => [['to hold 100 m', `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: 'Water potential falls from soil to leaf (and far more steeply to the air), so water moves that way.', facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: 'Cortex outside the bundles and pith inside them: parenchyma cells for packing and storage.', facts: () => [] },
  sepid: { text: 'The epidermis: a single layer of cells with a waxy cuticle.', facts: () => [] },
  sxylem: { text: 'Xylem: the inner side of each bundle. It carries water up and, being lignified, supports the stem.', facts: () => [['bundles (figure)', `${M.STEM.bundles}`]] },
  sphloem: { text: 'Phloem: the outer side of each bundle. It carries sap both ways.', facts: () => [] },
  cambium: { text: 'Cambium: a thin layer of dividing cells. They make new xylem inward and new phloem outward, so the stem thickens.', facts: () => [] },
  srise: { text: 'Water rising out of the cut xylem; sucrose moving both ways in the phloem.', facts: () => [] },
  hair: { text: 'The epidermis and its root hairs: thin, long extensions that greatly increase the area in contact with soil water.', facts: () => [] },
  rcortex: { text: 'The cortex: water and ions cross it through cell walls and from cell to cell.', facts: () => [] },
  endo: { text: 'The endodermis: its Casparian strip blocks the cell walls, so water and ions must pass through its membranes.', facts: () => [] },
  stele: { text: 'The stele: xylem in a central star, phloem between its arms.', facts: () => [] },
  ions: { text: 'Mineral ions: taken up by active transport and pumped into the xylem, lowering its water potential.', facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: 'Water follows the ions into the xylem by osmosis, from higher water potential to lower.', facts: () => [] },
  rpress: { text: 'Root pressure: water entering the xylem has only one way to go, up, so a positive pressure builds.', facts: () => [['typical', `${M.ROOT.pressure} MPa`], ['could lift', `${r0(M.ROOT_H)} m`]] },
  sieve: { text: 'Sieve tube elements: living cells without a nucleus, joined end to end into a tube with open lumens.', facts: () => [['nucleus', 'none at maturity']] },
  plates: { text: 'Sieve plates: perforated end walls. Sap flows through the pores; damage seals them.', facts: () => [] },
  companion: { text: 'Companion cells: nucleus, ribosomes and many mitochondria. They keep the sieve tube alive and load it with sucrose.', facts: () => [['loading', 'active: H⁺–sucrose cotransport']] },
  plasmo: { text: 'Plasmodesmata: channels through the walls joining companion cell and sieve tube element.', facts: () => [] },
  sap: { text: 'Phloem sap: mostly sucrose in water, with amino acids and hormones, moving under pressure.', facts: () => [] },
  source: { text: 'A source: here a leaf cell making sucrose by photosynthesis and loading it into the phloem.', facts: () => [['phloem Ψp', `${sg(M.SRC.psiP)} MPa`], ['phloem Ψ', `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: 'A sink: here a root cell, using sucrose in respiration or storing it as starch.', facts: () => [['phloem Ψp', `${sg(M.SNK.psiP)} MPa`], ['phloem Ψ', `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: 'The sieve tube between them: high pressure at the source end, lower at the sink end.', facts: () => [['pressure difference', `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: 'Xylem beside it: water enters the phloem from it at the source and returns to it at the sink.', facts: () => [] },
  sucrose: { text: 'Sucrose: loaded at the source, carried by mass flow, unloaded at the sink.', facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: 'Water: it follows sucrose into the phloem by osmosis, and leaves it again at the sink.', facts: () => [] },
  massflow: { text: 'Mass flow: the whole sap moves together, down the pressure gradient.', facts: () => [['rate (tracer)', `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: 'The bath: the more ink dots, the higher its solute concentration.', facts: cellFacts },
  twall: { text: 'The cell wall: cellulose, strong enough to resist the pressure of a swollen protoplast.', facts: s => [['pressure on it', `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: 'The protoplast: membrane, cytoplasm and vacuole (blue). It fills the wall when turgid and pulls away when plasmolyzed.', facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × full`], ['Ψp', `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: 'A red blood cell has no wall: it swells in a hypotonic bath and shrinks in a hypertonic one.', facts: s => [['volume', `${f(M.rbcVol(s.c))} × normal`], ...cellFacts(s)] },
  tflow: { text: 'Net water movement: by osmosis, toward the higher solute concentration.', facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? 'into the cells' : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? 'out of the cells' : 'none']] },
  pdata: { text: 'Each point: the mean % change in mass of the cylinders at one concentration (hypothetical class data).', facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: 'The least-squares line through the means.', facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% per M`]] },
  pcross: { text: 'Where the line crosses zero: the tissue neither gains nor loses water. That solution is isotonic with it.', facts: () => [['concentration', `${f(M.POT_X0)} M`], ['Ψ (HL)', `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: 'The cylinders, before and after soaking (length change exaggerated): longer in dilute solutions, shorter in strong ones.', facts: () => [] },
  utube: { text: 'An osmometer: pure water and a sucrose solution separated by a membrane.', facts: () => [] },
  membrane: { text: 'A partially permeable membrane: water crosses it; sucrose does not.', facts: () => [] },
  purewater: { text: 'Pure water at atmospheric pressure: Ψ = 0 by definition.', facts: () => [['Ψ', '0 kPa']] },
  solution: { text: 'The sucrose solution: its solutes lower Ψs; the piston’s pressure raises Ψp.', facts: s => [['Ψs', `${r0(M.OSM_PSIS)} kPa`], ['Ψp', `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: 'The piston: pressure applied to the solution, a positive pressure potential, as a cell wall applies to a turgid cell.', facts: s => [['Ψp', `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: 'Water moves from higher Ψ to lower: into the solution while its Ψ is below zero, out when the piston pushes it above.', facts: s => [['now', M.osmPsi(s.c) < -5 ? 'into the solution' : M.osmPsi(s.c) > 5 ? 'out of the solution' : 'no net movement']] },
};
