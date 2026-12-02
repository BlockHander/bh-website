// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Cell structure and function', sub: 'compartments and membranes',
    body: `
      <p class="lede">Every living thing is made of cells, and every cell is a bag of water and chemicals held apart from the world by a membrane.</p>
      <p>The figure is an animal cell, cut open. Inside its <b>plasma membrane</b> is the <b>cytoplasm</b>, and in a eukaryotic cell like this one, <b>organelles</b>: compartments with membranes of their own, each with a job.</p>
      <p>Blue vesicles carry newly made protein from the endoplasmic reticulum to the Golgi and on to the membrane, where it leaves the cell.</p>
      <p>This chapter names the organelles and their jobs, explains why cells stay small, then follows the membrane: what it is made of, what crosses it and how, how water moves, and where the organelles themselves came from.</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: 'An animal cell, cut away',
  },
  {
    kicker: '2.1', title: 'The parts of a cell', sub: 'ribosomes and the endomembrane system',
    body: `
      <p class="lede">Organelles divide the work of a eukaryotic cell. Prokaryotes, the bacteria and archaea, have no nucleus and no membrane-bound organelles, but every cell has a plasma membrane, cytoplasm, DNA and ribosomes.</p>
      <p><b>Ribosomes</b> make proteins. Each is rRNA and protein, with no membrane. They are found in all forms of life, a sign of common ancestry. <b>Free ribosomes</b> make proteins for the cytosol; ribosomes bound to the ER make proteins for membranes, for organelles and for export.</p>
      <p>The <b>endomembrane system</b> is a set of membranes linked by vesicles: the nuclear envelope, the ER, the Golgi, lysosomes, vacuoles and the plasma membrane.</p>
      <table class="data">
        <tr><th>organelle</th><th>job</th></tr>
        <tr><td>nucleus</td><td>holds the DNA; a double membrane, the nuclear envelope</td></tr>
        <tr><td>rough ER</td><td>membranes with bound ribosomes: protein synthesis, folding, transport</td></tr>
        <tr><td>smooth ER</td><td>no ribosomes: lipid synthesis, detoxification</td></tr>
        <tr><td>Golgi complex</td><td>modifies proteins chemically (adds carbohydrates, for example), sorts and packages them</td></tr>
      </table>
      <p>So a protein for export runs ${M.ROUTE.join(' → ')}, carried between them in vesicles.</p>
      <table class="data">
        <tr><th></th><th>typical size</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: 'The endomembrane route',
  },
  {
    kicker: '2.1', title: 'Mitochondria, chloroplasts, lysosomes and vacuoles', sub: 'energy, storage and recycling',
    body: `
      <p class="lede">A plant cell has all of an animal cell’s organelles but lysosomes (mostly), and adds chloroplasts, a large central vacuole and a cell wall.</p>
      <p><b>Mitochondria</b> have a double membrane: a smooth outer one and a folded inner one, whose folds are <b>cristae</b>. They make most of the cell’s ATP by cellular respiration (chapter 3).</p>
      <p><b>Chloroplasts</b>, in plants and algae, also have a double membrane. Inside are stacks of membrane sacs, the <b>thylakoids</b>, in a fluid called the <b>stroma</b>. They capture light energy in photosynthesis.</p>
      <p><b>Lysosomes</b> are membrane sacs of hydrolytic enzymes. They digest what the cell takes in, recycle worn-out parts, and take part in <b>apoptosis</b>, programmed cell death.</p>
      <p><b>Vacuoles</b> store and release water, ions, macromolecules and waste.</p>
      <table class="data">
        <tr><th></th><th>plant cell</th><th>animal cell</th></tr>
        <tr><td>number</td><td>usually one, central</td><td>several, small</td></tr>
        <tr><td>size</td><td>large: often most of the cell</td><td>small</td></tr>
        <tr><td>main job</td><td>holds water: its pressure keeps the cell firm (turgor)</td><td>storage, transport, digestion</td></tr>
      </table>
      <p>In the figure the vacuole fills ${pct(M.VAC_SHARE)} of the cell, and the chloroplasts and mitochondria ride the moving cytoplasm round it: <b>cytoplasmic streaming</b>.</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: 'A plant cell',
  },
  {
    kicker: '2.2', title: 'Why cells are small', sub: 'surface area to volume',
    body: `
      <p class="lede">A cell exchanges food, oxygen, waste and heat through its surface, but its need for them grows with its volume. As a cell grows, volume outruns surface.</p>
      <p>For a cube of side <i>s</i>:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>side (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>surface (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>volume (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>SA:V (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>Doubling the side multiplies the surface by 4 but the volume by 8, so it halves the ratio.</p>
      <p><b>A sphere.</b> ${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}. A cell of radius ${M.SPH.r1} µm has SA:V = ${num(M.sphRatio(M.SPH.r1))} µm⁻¹; at ${M.SPH.r2} µm, ${num(M.sphRatio(M.SPH.r2))} µm⁻¹, half as much surface for each unit of volume.</p>
      <p>Cut a cube of side ${M.SPLIT.big} into ${M.SPLIT_N} cubes of side ${M.SPLIT.small}: the same volume, ${M.SPLIT_GAIN} times the surface. Cells divide, flatten, or fold their membranes (microvilli, root hairs) to keep the ratio high; large organisms build exchange surfaces such as alveoli and villi.</p>
      <p>The ratio also sets heat loss. A small animal has more surface per gram, loses heat faster, and so has a higher metabolic rate per gram than a large one.</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: 'Surface against volume',
  },
  {
    kicker: '2.3', title: 'The fluid mosaic', sub: 'a sheet of lipid with proteins afloat',
    body: `
      <p class="lede">The plasma membrane is a <b>phospholipid bilayer</b> with proteins embedded in it and carbohydrates attached to its outer face.</p>
      <p>A phospholipid is <b>amphipathic</b>: a hydrophilic phosphate head and two hydrophobic fatty-acid tails. In water they form two layers, heads out to the water on each side, tails hidden in the middle.</p>
      <p>Membrane proteins sit by the same rule. <b>Integral proteins</b> span the bilayer: their nonpolar (hydrophobic) amino acids face the lipid tails, their polar and charged (hydrophilic) ones face the water. <b>Peripheral proteins</b> are held loosely to a surface.</p>
      <p>The membrane is <b>fluid</b>: lipids and most proteins drift sideways, as the figure shows. A lipid flipping from one layer to the other is rare. The proteins scattered through the lipid make the <b>mosaic</b>.</p>
      <p><b>Cholesterol</b>, among the lipids of vertebrate animal cells, regulates fluidity: it steadies the membrane when warm and keeps it from packing solid when cold.</p>
      <p><b>Glycoproteins</b> and <b>glycolipids</b> carry short carbohydrate chains on the outer face, used in cell recognition.</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: 'The fluid mosaic',
  },
  {
    kicker: '2.4', title: 'Selective permeability', sub: 'the hydrophobic core decides',
    body: `
      <p class="lede">A membrane lets some substances through and not others. The barrier is the bilayer’s hydrophobic middle.</p>
      <table class="data">
        <tr><th>molecule</th><th>kind</th><th>crosses the bilayer</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>Small nonpolar molecules (O<sub>2</sub>, CO<sub>2</sub>, N<sub>2</sub>) dissolve in the tails and pass straight through. Water is small enough to trickle through, but most of it goes through protein channels. Large polar molecules and ions, which are held in shells of water, cannot enter the nonpolar core: they need <b>transport proteins</b>.</p>
      <p>So the cell controls what crosses by which proteins it puts in its membrane, and can keep its inside different from its outside.</p>
      <p><b>Cell walls.</b> Plants, fungi and most prokaryotes have a wall outside the plasma membrane: cellulose in plants, chitin in fungi, peptidoglycan in bacteria. It gives shape and support, is a further barrier to some substances, and resists the pressure of water coming in, so the cell does not burst (osmotic lysis).</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: 'What crosses a bare bilayer',
  },
  {
    kicker: '2.5', title: 'Moving across the membrane', sub: 'passive, active and in bulk',
    body: `
      <p class="lede">A substance crosses a membrane either down its concentration gradient, for free, or up it, at a cost.</p>
      <p><b>Passive transport</b> is the net movement of molecules from high concentration to low, with no input of metabolic energy. Molecules cross both ways (red, left), but more cross from the crowded side, so the net flow is down the gradient until the concentrations even out. Diffusion through the bilayer, and facilitated diffusion through proteins (2.6), are passive.</p>
      <p><b>Active transport</b> moves molecules from low concentration to high. It needs energy put in directly, usually from ATP, and a transport protein: the pump (blue, center). The sodium–potassium pump (2.8) is the example to know.</p>
      <p>Selective permeability plus active transport is how a cell builds and keeps <b>concentration gradients</b> across its membranes.</p>
      <p>Large molecules and particles go in bulk, in vesicles, and that also takes energy. In <b>exocytosis</b> a vesicle fuses with the plasma membrane and releases its contents outside: how cells secrete proteins such as hormones. In <b>endocytosis</b> the membrane folds in around material and pinches off as a vesicle: <b>phagocytosis</b> (particles, whole cells), <b>pinocytosis</b> (fluid), <b>receptor-mediated endocytosis</b> (specific molecules bound to receptors).</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: 'Down, up, and in bulk',
  },
  {
    kicker: '2.6', title: 'Facilitated diffusion', sub: 'downhill, through proteins',
    body: `
      <p class="lede">Ions and large polar molecules need a membrane protein to cross. When they move down their gradient through one, it is <b>facilitated diffusion</b>: passive, no ATP.</p>
      <p><b>Channel proteins</b> form pores. Charged ions, including Na<sup>+</sup> and K<sup>+</sup>, need channels to cross. Many channels pass one kind of ion only: in the figure the K<sup>+</sup> channel lets K<sup>+</sup> (blue) out, down its gradient, but not Na<sup>+</sup> (red). Many channels are <b>gated</b>, opening only in response to a signal.</p>
      <p><b>Aquaporins</b> are channels for water. Large amounts of water cross the membrane through them, single file, by osmosis.</p>
      <p><b>Carrier proteins</b> bind a molecule such as glucose on one side, change shape, and release it on the other. Moving down the gradient this way is still passive.</p>
      <p>Because ions carry charge, their movement through channels can leave one side of the membrane more positive than the other: the membrane becomes <b>polarized</b>.</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: 'A K⁺ channel and an aquaporin',
  },
  {
    kicker: '2.7', title: 'Tonicity and water potential', sub: 'which way water moves',
    body: `
      <p class="lede"><b>Osmosis</b> is the diffusion of water across a selectively permeable membrane. Water moves toward the side with more dissolved solute.</p>
      <p>Compared with a cell, a solution is <b>hypotonic</b> (less solute: water moves in), <b>isotonic</b> (equal: no net movement) or <b>hypertonic</b> (more solute: water moves out). In the figure the bath swings from ${M.TON.lo} M to ${M.TON.hi} M around the cells’ ${M.TON.C0} M.</p>
      <p><b>Water potential</b>, Ψ, puts this in numbers. Water moves from higher Ψ to lower Ψ.</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> is the ionization constant (1 for sucrose, 2 for NaCl), <i>C</i> the molar concentration, <i>R</i> = ${R} L·bar/(mol·K), <i>T</i> in kelvins. Pure water in an open beaker has Ψ = 0; solute makes Ψ<sub>s</sub> negative; pressure Ψ<sub>p</sub> raises Ψ.</p>
      <p><b>Example.</b> A ${M.BATH.C} M sucrose solution, open to the air, at ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>A plant cell with Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar and Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar has Ψ = ${f(M.PCELL_PSI, 1)} bar. Put in this solution, it loses water: ${f(M.PCELL_PSI, 1)} is higher than ${f(M.BATH_PSI)}.</p>
      <p>An animal cell has no wall: in a hypotonic solution it swells and can burst; in a hypertonic one it shrinks. A plant cell in a hypotonic solution presses its membrane against the wall and becomes <b>turgid</b>, its healthy state; in a hypertonic one the cytoplasm pulls away from the wall: <b>plasmolysis</b>.</p>
      <p><b>Osmoregulation</b> keeps water and solutes in balance: freshwater protists pump water out with contractile vacuoles; animals regulate the solutes in their blood.</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: 'Cells in a changing solution',
  },
  {
    kicker: '2.8', title: 'The sodium–potassium pump', sub: 'active transport, one ATP at a time',
    body: `
      <p class="lede">The Na<sup>+</sup>/K<sup>+</sup> ATPase moves ${M.PUMP.na} Na<sup>+</sup> out of the cell and ${M.PUMP.k} K<sup>+</sup> in for each ATP it uses, both against their gradients.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>The energy goes into the pump’s shape: ATP transfers its last phosphate to the pump, which changes shape and opens to the outside; when the phosphate leaves, it changes back.</p>
      <table class="data">
        <tr><th>typical</th><th>outside</th><th>inside</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>Each cycle moves ${M.NET_CHARGE} more positive charge out than in. With K<sup>+</sup> leaking out through channels, this keeps the inside of the cell negative: a <b>membrane potential</b>, about ${M.PUMP.rest} mV in a resting neuron.</p>
      <p>Without ATP the pump stops and the gradients run down by diffusion.</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: 'The Na⁺/K⁺ pump',
  },
  {
    kicker: '2.9', title: 'Compartments', sub: 'membranes keep reactions apart',
    body: `
      <p class="lede">Internal membranes divide a eukaryotic cell into compartments, each with its own conditions and enzymes.</p>
      <p><b>Fewer competing reactions.</b> A lysosome keeps its hydrolytic enzymes, which would digest the cell, behind a membrane, at pH ${M.LYSO.pH} against the cytosol’s ${M.LYSO.cyto}. That is ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} times the H<sup>+</sup> concentration. The enzymes work best at acid pH, so any that leak into the cytosol do little harm.</p>
      <p><b>More surface.</b> Many reactions run on membranes, so a membrane’s area limits them. The mitochondrion’s inner membrane is folded into cristae; in the figure the folds make it ${f(M.FOLD_GAIN, 1)} times the area of the smooth outer membrane. Chloroplasts stack thylakoids the same way.</p>
      <p>Two membranes also make two spaces: the mitochondrion has an <b>intermembrane space</b> and an inner <b>matrix</b>, and chapter 3 uses the difference between them.</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: 'Folds and compartments',
  },
  {
    kicker: '2.10', title: 'Where organelles came from', sub: 'endosymbiosis',
    body: `
      <p class="lede">Mitochondria and chloroplasts were once free-living prokaryotes, taken in by an ancestral host cell and kept: <b>endosymbiosis</b>.</p>
      <p>In the figure a host cell engulfs an aerobic bacterium. It is not digested; it lives on inside a membrane from the host, and divides. Its descendants are mitochondria. Later, in the line that led to plants and algae, a cell that already had mitochondria took in a photosynthetic bacterium (a cyanobacterium): the ancestor of chloroplasts.</p>
      <table class="data">
        <tr><th>evidence</th><th>mitochondria and chloroplasts</th></tr>
        <tr><td>membranes</td><td>two: the inner from the bacterium, the outer from the host</td></tr>
        <tr><td>DNA</td><td>their own, circular, like a bacterium’s</td></tr>
        <tr><td>ribosomes</td><td>their own, similar to bacterial ribosomes</td></tr>
        <tr><td>reproduction</td><td>divide by fission, as bacteria do, apart from the cell’s division</td></tr>
        <tr><td>size</td><td>about that of a bacterium</td></tr>
      </table>
      <p>Prokaryotes have no internal membrane-bound organelles, but they have regions inside with special structures and jobs, such as the nucleoid where their DNA is. Eukaryotic cells keep their DNA in a nucleus and their reactions in membrane-bound organelles.</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: 'Endosymbiosis',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: 'The plasma membrane: a phospholipid bilayer with proteins, enclosing the cytoplasm. It decides what enters and leaves.', facts: () => [['made of', 'phospholipids, proteins, cholesterol, carbohydrates'], ['in', 'every cell']] },
  nucleus: { text: 'The nucleus holds the cell’s DNA. Its envelope is a double membrane with pores; the dark nucleolus is where ribosomes are assembled.', facts: () => [['membranes', '2'], ['in prokaryotes', 'none: DNA in a nucleoid']] },
  rer: { text: 'Rough ER: membrane sheets continuous with the nuclear envelope, studded with ribosomes. Proteins made here go into the ER, to be folded and sent on in vesicles.', facts: () => [['ribosomes', 'bound'], ['makes', 'secreted and membrane proteins']] },
  ser: { text: 'Smooth ER: tubes without ribosomes. It makes lipids and detoxifies drugs and poisons.', facts: () => [['ribosomes', 'none']] },
  golgi: { text: 'The Golgi complex: a stack of flattened sacs. Vesicles from the ER arrive at the cis face; proteins are modified as they pass through and leave from the trans face in new vesicles.', facts: s => [['vesicle 1', stageName(M.vesU(s.c, 0))], ['vesicle 2', stageName(M.vesU(s.c, 1))], ['vesicle 3', stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: 'Transport vesicles bud from one membrane and fuse with the next, carrying protein along the endomembrane system. At the plasma membrane they empty it outside: exocytosis.', facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: 'Mitochondria: a smooth outer membrane and a folded inner one. They make most of the cell’s ATP.', facts: () => [['membranes', '2'], ['own DNA', 'yes, circular']] },
  lyso: { text: 'Lysosomes: membrane sacs of hydrolytic enzymes that digest food, recycle old organelles and help in apoptosis.', facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: 'Free ribosomes, in the cytosol: rRNA and protein, no membrane. They make proteins that stay in the cytosol.', facts: () => [['size', '25 nm'], ['in', 'all cells']] },
  wall: { text: 'The cell wall, outside the plasma membrane: cellulose in plants. It gives the cell its shape and resists the pressure of the water inside.', facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: 'The central vacuole, bounded by a membrane called the tonoplast. It stores water, ions and wastes; its water pressing out gives the cell turgor.', facts: () => [['share of the cell (figure)', pct(M.VAC_SHARE)], ['in animal cells', 'small, several']] },
  pnucleus: { text: 'The nucleus of a plant cell, pushed toward the edge by the vacuole.', facts: () => [] },
  chloro: { text: 'Chloroplasts: double membrane, with stacked thylakoids inside. Photosynthesis happens here. They ride the streaming cytoplasm round the vacuole.', facts: s => [['one lap', `${M.PLANT.stream} s`], ['membranes', '2 (plus thylakoids)']] },
  pmito: { text: 'Plant cells have mitochondria as well as chloroplasts: they respire too.', facts: () => [] },
  cube: { text: 'A cubic cell of side s. Its surface grows as s², its volume as s³.', facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['surface 6s²', `${f(M.sa(x), 1)} µm²`], ['volume s³', `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: 'SA:V = 6/s for a cube: every time the side doubles, the ratio halves.', facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: 'Phospholipids: hydrophilic heads face the water on both sides; hydrophobic tails meet in the middle. They drift sideways in their own layer.', facts: () => [['heads', 'hydrophilic (phosphate)'], ['tails', 'hydrophobic (fatty acids)']] },
  proteins: { text: 'Integral proteins span the bilayer: hydrophobic amino acids where they meet the tails, hydrophilic ones where they meet the water. They drift through the lipid.', facts: () => [['jobs', 'transport, receptors, enzymes, attachment']] },
  glyco: { text: 'Glycoproteins: proteins with carbohydrate chains, always on the outer face. Cells recognize one another by them.', facts: () => [] },
  peripheral: { text: 'Peripheral proteins sit on a surface of the membrane, bound to lipid heads or integral proteins, not in the hydrophobic core.', facts: () => [] },
  pbilayer: { text: 'The bilayer’s nonpolar core is the barrier: it lets small nonpolar molecules through and turns back ions and large polar molecules.', facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: 'O₂ and CO₂: small and nonpolar, they dissolve in the lipid tails and diffuse straight through.', facts: () => [['crosses', 'freely']] },
  water: { text: 'Water is small but polar. A little crosses the bilayer itself (one of the three here); most goes through aquaporins.', facts: () => [['crosses', 'slowly']] },
  polar: { text: 'Glucose is large and polar: the hydrophobic core turns it back. It crosses through carrier proteins.', facts: () => [['crosses', 'only with a protein']] },
  ions: { text: 'Ions carry a charge and a shell of water; they cannot enter the nonpolar core. They cross through channels and pumps.', facts: () => [['crosses', 'only with a protein']] },
  diffuse: { text: 'Diffusion: molecules wander at random and cross both ways, but more cross from the crowded side, so the net movement is down the gradient.', facts: () => [['outside (shown)', `${M.TRANS.top}`], ['inside (shown)', `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: 'A pump carries molecules from low concentration to high, against the gradient. It needs ATP.', facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: 'Exocytosis: a vesicle fuses with the plasma membrane and releases its contents outside. Cells secrete proteins this way.', facts: () => [['needs energy', 'yes']] },
  endocyt: { text: 'Endocytosis: the membrane folds round material and pinches off as a vesicle. Phagocytosis, pinocytosis and receptor-mediated endocytosis are kinds.', facts: () => [['needs energy', 'yes']] },
  channel: { text: 'A K⁺ channel: a pore lined by protein. K⁺, high inside, flows out through it single file. It is selective: Na⁺ does not pass.', facts: s => [['K⁺ through (since start)', `${M.kThrough(s.c)}`], ['energy', 'none: passive']] },
  aqua: { text: 'An aquaporin: a channel for water. Here the cell is in a hypotonic solution, so water moves in.', facts: () => [['per loop (shown)', `${M.FACIL.wPer} H₂O`]] },
  kions: { text: 'K⁺ ions: many inside, few outside. Through an open channel they move out, down their gradient.', facts: () => [] },
  naions: { text: 'Na⁺ ions: many outside, few inside. This channel does not let them through.', facts: () => [] },
  wfile: { text: 'Water molecules passing through the aquaporin single file, from higher water potential (outside) to lower (inside).', facts: () => [] },
  bath: { text: 'The bath: its solute concentration swings above and below the cells’ own.', facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ['Ψ = −CRT', `${f(M.psiOut(s.c))} bar`], ['to the animal cell now', M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: 'An animal cell has no wall. Water moves in when the bath is hypotonic (it swells), out when hypertonic (it shrinks). Its solutes stay put, so its concentration follows its volume.', facts: s => [['cell concentration', `${f(M.cIn(s.c))} M`], ['Ψ cell', `${f(M.psiCell(s.c))} bar`], ['Ψ bath', `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × normal`]] },
  pcell: { text: 'A plant cell. In a hypotonic bath it fills its wall and pressure builds (turgid); in a hypertonic one the protoplast shrinks from the wall (plasmolysis).', facts: s => [['Ψp (pressure)', `${f(M.plantPsiP(s.c))} bar`], ['protoplast volume', `${f(M.plantVol(s.c))} × full`]] },
  pump: { text: 'The Na⁺/K⁺ pump: a protein that alternately opens to the cytoplasm and to the outside, powered by phosphorylation from ATP.', facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: 'Na⁺: 3 pumped out per cycle, up a gradient (more outside).', facts: s => [['pumped out', `${M.PUMP.na * M.pumpCycles(s.c)}`], ['outside / inside', `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: 'K⁺: 2 pumped in per cycle, up a gradient (more inside).', facts: s => [['pumped in', `${M.PUMP.k * M.pumpCycles(s.c)}`], ['inside / outside', `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: 'ATP gives its last phosphate to the pump; ADP leaves. One ATP per cycle.', facts: s => [['ATP used', `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: 'A mitochondrion, cut open: the outer membrane, the folded inner membrane, and its own circular DNA in the matrix.', facts: () => [['outer area (figure)', `${f(M.OUTER_AREA, 1)}`], ['inner area (figure)', `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: 'The cristae: folds of the inner membrane. The enzymes that make ATP sit on them, so more fold means more of them.', facts: () => [['folds (figure)', `${M.MITO.n}`], ['inner ÷ outer area', `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: 'A lysosome: hydrolytic enzymes (red) in an acid compartment, walled off from the rest of the cell.', facts: () => [['pH inside', `${M.LYSO.pH}`], ['pH of the cytosol', `${M.LYSO.cyto}`], ['H⁺ ratio', `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: 'A food vacuole fuses with the lysosome; its polymer is hydrolyzed into monomers the cell can use.', facts: () => [] },
  host: { text: 'The host: an ancestral cell, larger than the bacterium, that took it in by engulfing it.', facts: () => [] },
  bact: { text: 'The aerobic bacterium: kept, not digested. It ends up inside two membranes, its own and one from the host, and keeps its own DNA and its way of dividing.', facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: 'Mitochondria: descendants of engulfed bacteria. Two membranes, their own circular DNA and ribosomes; they divide by fission.', facts: () => [] },
};
