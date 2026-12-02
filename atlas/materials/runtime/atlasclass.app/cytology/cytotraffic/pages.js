// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Vesicle traffic', sub: 'coats, SNAREs, the Golgi and endocytosis',
    body: `
      <p class="lede">Proteins that enter the ER never have to cross a membrane again. They travel in small membrane bubbles, vesicles, that bud from one compartment and fuse with the next, carrying both their contents and their membrane.</p>
      <p>Two routes run through the cell. The <b>secretory</b> (biosynthetic) route goes outward: ER, Golgi, and then lysosomes, secretory granules or the cell surface. The <b>endocytic</b> route comes in: from the surface to endosomes and lysosomes. Both depend on the same steps: budding, docking, fusion.</p>
      <p>James Rothman, Randy Schekman and Thomas Südhof shared the 2013 Nobel Prize in Physiology or Medicine for working out the machinery.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: 'A coated vesicle budding',
  },
  {
    kicker: '4.1', title: 'Coated vesicles', sub: 'budding from a membrane',
    body: `
      <p class="lede">A flat membrane does not bud by itself. A protein <b>coat</b> assembles on its cytosolic face, gathers the right cargo, and bends the membrane into a bud.</p>
      <table class="data">
        <tr><th>coat</th><th>route</th><th>recruited by</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Clathrin</b> is a three-legged triskelion of three heavy and three light chains; triskelions lock together into a basket of hexagons and pentagons. It does not touch the cargo: <b>adaptor proteins</b> bind both clathrin and the tails of cargo receptors, so the coat selects what goes in. As the bud deepens, <b>dynamin</b>, a GTPase, wraps its neck and pinches it off. Soon after, the coat falls away so that the vesicle can fuse.</p>
      <p>Vesicles are small. One ${M.BUD.d} nm across has a membrane area of</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>and at about ${M.BUD.lipidArea} nm² per lipid in each of the two leaflets, it carries roughly ${big(M.LIPIDS80 / 1000)},000 lipids.</p>
      <p>Coats are timed by small GTPases. Sar1 (for COPII) and Arf1 (for COPI and clathrin at the Golgi) bind the membrane only in their GTP form; when they hydrolyze the GTP, they let go, and the coat comes apart.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: 'A clathrin-coated pit pinching off',
  },
  {
    kicker: '4.2', title: 'Docking and fusion', sub: 'Rabs, tethers and SNAREs',
    body: `
      <p class="lede">A vesicle must fuse with the right membrane and no other. Two families of protein make the match.</p>
      <p><b>Rab proteins</b>, more than 60 kinds in humans, are GTPases that mark compartments: Rab5 marks early endosomes, Rab7 late ones, Rab1 the ER-to-Golgi route. A Rab-GTP on the vesicle is caught by a long <b>tethering protein</b> on the right target, which reels the vesicle in.</p>
      <p><b>SNAREs</b> do the fusing. A <b>v-SNARE</b> on the vesicle (synaptobrevin at a synapse) pairs with <b>t-SNAREs</b> on the target (syntaxin and SNAP-25). Their ${M.SNARE.helices} helices, ${M.SNARE.v} from the vesicle and ${M.SNARE.t} from the target, zip together from their tips down to the membranes, and the energy released forces the two bilayers into one. Cargo spills into the target, and the vesicle’s membrane becomes part of it.</p>
      <p>Afterwards, the SNAREs sit in one membrane as a tight bundle. <b>NSF</b>, an ATPase, pulls them apart to be used again.</p>
      <table class="data">
        <tr><th>toxin</th><th>effect</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Both toxins are proteases aimed at neuronal SNAREs: they stop synaptic vesicles from fusing, and the transmitter is never released. Botulinum toxin, in tiny doses, is used to relax muscles in medicine and cosmetics.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: 'A vesicle docking and fusing',
  },
  {
    kicker: '4.3', title: 'The Golgi apparatus', sub: 'processing and sorting',
    body: `
      <p class="lede">The Golgi is a stack of flattened cisternae, usually four to six. Material enters at the <b>cis</b> face, from the ER, and leaves at the <b>trans</b> face, sorted for its destination.</p>
      <p>How cargo moves through is mostly by <b>cisternal maturation</b>: a new cis cisterna forms from vesicles arriving from the ER, and each cisterna then moves up the stack and changes character, as COPI vesicles carry its earlier enzymes back down to the younger cisternae behind. Cargo rides in the cisterna; the enzymes stay put by being carried back. That is what the figure shows.</p>
      <p>On the way, the N-linked oligosaccharide each protein received in the ER is remodeled:</p>
      <table class="data">
        <tr><th>where</th><th>what happens</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Two tags do the sorting. Soluble ER proteins carry a C-terminal <b>KDEL</b>; if they leak to the Golgi, KDEL receptors bind them and COPI vesicles bring them back. Lysosomal enzymes get <b>mannose 6-phosphate</b> in the cis Golgi; in the trans Golgi network, M6P receptors bind them and send them in clathrin-coated vesicles to endosomes, and from there to lysosomes. In <b>I-cell disease</b> the enzyme that adds the phosphate is missing: lysosomal enzymes are secreted instead, and undigested material fills the lysosomes.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: 'A Golgi stack maturing',
  },
  {
    kicker: '4.4', title: 'Secretion', sub: 'constitutive and regulated exocytosis',
    body: `
      <p class="lede">Proteins leave the trans Golgi network for the cell surface along two paths.</p>
      <p>In <b>constitutive secretion</b>, which every cell runs all the time, vesicles bud from the trans Golgi and fuse with the plasma membrane as soon as they arrive. They deliver new membrane lipids and proteins, and secrete things like the collagen and other proteins of the extracellular matrix. A protein with no other sorting signal goes this way by default.</p>
      <p>In <b>regulated secretion</b>, specialized cells (endocrine cells, exocrine cells, neurons) pack proteins into <b>secretory granules</b>, where the cargo condenses into a dense core. The granules wait near the membrane until a signal, usually a rise of cytosolic Ca²⁺ from about ${M.SEC.ca[0]} µM to about ${M.SEC.ca[1]} µM, makes them fuse. A pancreatic β cell stores about ${big(M.SEC.granules)} insulin granules; a rise in blood glucose triggers the Ca²⁺ signal that releases them.</p>
      <p>Proteins can be cut on the way. Proinsulin, one chain, is cleaved in the granules into insulin’s two chains and the C-peptide, which is released with it; that is why a C-peptide test measures how much insulin a patient’s own pancreas makes.</p>
      <p>Every fusion adds the vesicle’s membrane to the surface. A cell that secretes heavily would swell without limit, so endocytosis takes membrane back at the same rate.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: 'Two ways out of the cell',
  },
  {
    kicker: '4.5', title: 'Endocytosis and lysosomes', sub: 'the LDL receptor',
    body: `
      <p class="lede">Cells take up specific large molecules by <b>receptor-mediated endocytosis</b>: receptors gather in clathrin-coated pits, the pits bud in, and the cargo is delivered to endosomes and, often, lysosomes.</p>
      <p>The classic example is cholesterol. It travels in the blood in <b>low-density lipoprotein</b> (LDL), particles about ${M.LDL.d} nm across, each carrying about ${big(M.LDL.esters)} molecules of cholesteryl ester. In the figure:</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        <tr><td>1</td><td>LDL binds LDL receptors gathered in a coated pit</td></tr>
        <tr><td>2</td><td>the pit buds in as a coated vesicle and loses its coat</td></tr>
        <tr><td>3</td><td>the vesicle fuses with an <b>early endosome</b>, pH about ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>the acid makes LDL let go; receptors bud off and return to the surface</td></tr>
        <tr><td>5</td><td>LDL goes on to a lysosome, where its cholesteryl esters are split to free cholesterol</td></tr>
      </table>
      <p>A receptor makes one round trip about every ${M.LDL.recycleMin} minutes. Michael Brown and Joseph Goldstein found the pathway by studying <b>familial hypercholesterolemia</b>: patients whose receptors are missing or cannot gather in coated pits keep LDL in their blood, and develop atherosclerosis young. They won the 1985 Nobel Prize in Physiology or Medicine.</p>
      <p><b>Lysosomes</b> hold about ${M.HYDROLASES} kinds of acid hydrolase that work best near pH ${M.PH.lyso}. A V-type ATPase pumps H⁺ in, keeping [H⁺] about 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} times the cytosol’s. If a lysosome leaks, its enzymes do little damage at the cytosol’s neutral pH.</p>
      <p>Endocytosis is busy. A macrophage takes in about ${M.MACRO.perMin}% of its plasma membrane every minute, its whole surface in about ${f(M.WHOLE_MIN, 0)} minutes, and returns it just as fast.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: 'LDL into the cell',
  },
];

export const PLATES = {
  pm: { text: 'The plasma membrane, where clathrin-coated pits form.', facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: 'The bud deepens on a narrowing neck and pinches off as a vesicle, carrying cargo receptors (red).', facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: 'Clathrin triskelions (blue) assemble into a cage on the cytosolic face, then fall off once the vesicle is free.', facts: () => [['triskelion', '3 heavy + 3 light chains'], ['cage', 'hexagons and pentagons']] },
  dynamin: { text: 'Dynamin rings the neck and constricts it, using GTP, until the membrane splits.', facts: () => [['energy', 'GTP']] },
  target: { text: 'The target membrane, with t-SNAREs that match only the right vesicles.', facts: () => [['t-SNAREs', 'syntaxin, SNAP-25']] },
  dockVesicle: { text: 'A transport vesicle carrying cargo (red), docking and then fusing.', facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: 'One v-SNARE helix (red) and three t-SNARE helices (blue) zip into a bundle that pulls the membranes together.', facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ['taken apart by', 'NSF, using ATP']] },
  rab: { text: 'A Rab-GTP on the vesicle is caught by a tethering protein on the target membrane.', facts: () => [['Rabs in humans', 'more than 60']] },
  stack: { text: 'Each cisterna forms at the cis face, climbs, matures, and leaves at the trans face as vesicles and granules.', facts: () => [['cisternae', 'usually 4–6']] },
  golgiCargo: { text: 'Secretory proteins (red) ride up through the stack in their cisterna.', facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: 'COPI vesicles carry Golgi enzymes back to younger cisternae, and escaped ER proteins (KDEL) back to the ER.', facts: () => [['coat', 'COPI'], ['ER retrieval signal', 'KDEL']] },
  erExit: { text: 'COPII vesicles leave ER exit sites and fuse to form each new cis cisterna.', facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: 'The plasma membrane, growing with each fusion and shrinking with each endocytosis.', facts: () => [['balance', 'exocytosis = endocytosis']] },
  constitutive: { text: 'Vesicles fuse as they arrive, with no signal.', facts: () => [['in', 'every cell']] },
  granules: { text: 'Dense-core granules wait under the membrane, and fuse together when Ca²⁺ rises.', facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ['β-cell granules', `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: 'The trigger: Ca²⁺ entering through channels raises the cytosolic level about tenfold for a moment.', facts: s => [['Ca²⁺ now', `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: 'The plasma membrane, where LDL receptors cluster in coated pits.', facts: () => [['pit coat', 'clathrin + AP2 adaptor']] },
  ldl: { text: 'LDL particles (red): a shell of phospholipid, cholesterol and one apoB protein round a core of cholesteryl esters.', facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ['cholesteryl esters', `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: 'LDL receptors (blue) ride in, let go in the endosome’s acid, and return to the surface.', facts: () => [['round trip', `≈ ${M.LDL.recycleMin} min`]] },
  endosome: { text: 'The early endosome, a sorting station: what lets go of its receptor goes on to lysosomes; receptors go back.', facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: 'The lysosome, kept acid by a proton pump, where macromolecules are digested.', facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} kinds`], ['[H⁺] vs cytosol', `${big(M.H_RATIO)} ×`]] },
};
