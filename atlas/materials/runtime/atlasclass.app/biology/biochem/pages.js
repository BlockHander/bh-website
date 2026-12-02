// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = 'H<sub>2</sub>O';
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Chemistry of life', sub: 'the molecules that make it go',
    body: `
      <p class="lede">A living thing is built from a few kinds of atoms, arranged into a few kinds of large molecules, all of it bathed in water.</p>
      <p>The figure is liquid water. Each molecule is one oxygen (red) and two hydrogens (white). The blue links are <b>hydrogen bonds</b>: weak attractions between one molecule’s hydrogen and the next one’s oxygen. They form and break constantly as the molecules tumble.</p>
      <p>Those bonds explain why water sticks to itself and to surfaces, and why it resists changes in temperature.</p>
      <p>This chapter starts with water, then the elements of life, then the reactions that join small molecules into large ones. It ends with the four classes of biological macromolecules: <b>carbohydrates</b>, <b>lipids</b>, <b>nucleic acids</b> and <b>proteins</b>. In each, the order and shape of the parts decide what the molecule does.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: 'Liquid water',
  },
  {
    kicker: '1.1', title: 'Water is polar', sub: 'and hydrogen bonds hold it together',
    body: `
      <p class="lede">Oxygen pulls on shared electrons harder than hydrogen does. That uneven sharing makes water polar, and polarity makes hydrogen bonds.</p>
      <p>Each O–H bond in water is a <b>covalent bond</b>: the atoms share a pair of electrons. Oxygen is more <b>electronegative</b> (${M.EN.O} on the Pauling scale, against ${M.EN.H} for hydrogen), so the shared electrons spend more time near the oxygen. The bond is a <b>polar covalent bond</b>.</p>
      <p>The result is a <b>partial negative charge</b> (δ−) on the oxygen and a <b>partial positive charge</b> (δ+) on each hydrogen. The molecule is bent, at ${M.WATER.HOH}°, so the charges don’t cancel: water is a <b>polar molecule</b>.</p>
      <p>A <b>hydrogen bond</b> is the attraction between a δ+ hydrogen and a δ− atom (oxygen or nitrogen) of another molecule, or of another part of the same large molecule. It is much weaker than a covalent bond. Each water molecule can hydrogen-bond to up to four neighbors; in the liquid the bonds last only fractions of a nanosecond, then re-form.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>molar mass (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>boiling point (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Molecules of similar size, very different boiling points. Water boils ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C above methane because boiling must break its hydrogen bonds. Hydrogen bonds also hold the two strands of DNA together and help fold proteins.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: 'Hydrogen bonds, forming and breaking',
  },
  {
    kicker: '1.1', title: 'Cohesion and adhesion', sub: 'water pulls on water, and on surfaces',
    body: `
      <p class="lede">The hydrogen bonds between neighboring water molecules give water cohesion, adhesion and surface tension.</p>
      <p><b>Cohesion</b> is water sticking to water: hydrogen bonds hold the molecules together. <b>Adhesion</b> is water sticking to another polar or charged surface, such as glass or a plant cell wall. <b>Surface tension</b> is cohesion at a surface: the top layer of molecules is pulled inward and sideways, so the surface acts like a stretched film. It holds up a water strider.</p>
      <p>In the figure, three glass tubes stand in water. Adhesion pulls water up the glass, curving the surface (the <b>meniscus</b>); cohesion drags the rest of the column up behind it. The narrower the tube, the more wall there is for each gram of water, and the higher the water climbs:</p>
      <table class="data">
        <tr><th>tube radius (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>height of rise (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Halve the radius and the height doubles. This climb is <b>capillary action</b>.</p>
      <p><b>In a plant.</b> Water evaporates from the leaves, and the column of water in the xylem is pulled up behind it. The column holds together by cohesion and clings to the xylem walls by adhesion, so a tree can lift water tens of meters without a pump.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: 'Capillary rise in three tubes',
  },
  {
    kicker: '1.1', title: 'Water holds heat', sub: 'high specific heat, high heat of vaporization',
    body: `
      <p class="lede">Heat has to break hydrogen bonds before it can speed water molecules up. So water warms slowly and evaporates only by carrying away a lot of heat.</p>
      <p><b>Specific heat</b> is the energy needed to warm 1 g of a substance by 1 °C. Water’s is ${M.HEAT.cWater} J/(g·°C), high for a liquid. In the figure, equal ${M.HEAT.P} W heaters run for ${tEnd} s under ${M.HEAT.m} g of water and ${M.HEAT.m} g of ethanol, each starting at ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>specific heat (J/(g·°C))</th><th>after ${tEnd} s (°C)</th></tr>
        <tr><td>water</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>ethanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Worked example.</b> Each liquid receives ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. For water, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. The same heat warms the ethanol ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>A high specific heat lets an organism, a lake or a coastline hold a steady temperature while the air around it swings: part of maintaining <b>homeostasis</b>.</p>
      <p><b>Heat of vaporization</b> is the energy needed to evaporate 1 g of liquid. Water’s is ${M.VAP.water37} kJ/g at body temperature (ethanol’s, ${M.VAP.ethanol} kJ/g). The molecules that escape take that heat with them: <b>evaporative cooling</b>. If a ${M.BODY.mass} kg person evaporates ${M.BODY.sweat} g of sweat, it carries off ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, enough to cool the body by about ${f1(M.sweatCool)} °C.</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: 'Same heat, two liquids',
  },
  {
    kicker: '1.2', title: 'The elements of life', sub: 'atoms from the environment, built into new molecules',
    body: `
      <p class="lede">An organism builds its molecules from atoms it takes in. Carbon, hydrogen and oxygen make up most of every biological molecule; nitrogen, phosphorus and sulfur go into some classes and not others.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* Phosphorus is in <b>phospholipids</b>, the lipids of membranes (whose heads often carry nitrogen too); fats and steroids are only C, H and O.</p>
      <ul>
        <li><b>Nitrogen</b> is in proteins (every amino acid has an amine group) and in nucleic acids (every base).</li>
        <li><b>Phosphorus</b> is in nucleic acids (the phosphate of every nucleotide) and phospholipids. Proteins and carbohydrates have none.</li>
        <li><b>Sulfur</b> is in proteins (in the R groups of two amino acids) but not in nucleic acids.</li>
      </ul>
      <p>That difference is a tool. A tracer of radioactive sulfur labels a cell’s proteins and not its DNA; radioactive phosphorus labels its DNA and RNA and not its proteins.</p>
      <p>The atoms come from the environment: a plant takes carbon from CO<sub>2</sub>, hydrogen and oxygen from water, and nitrogen, phosphorus and sulfur from ions in the soil. An animal takes them in as food. By mass, a human is ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: 'The elements of each class',
  },
  {
    kicker: '1.3', title: 'Building and breaking polymers', sub: 'dehydration synthesis and hydrolysis',
    body: `
      <p class="lede">Large biological molecules are <b>polymers</b>: chains of small subunits, <b>monomers</b>, joined by covalent bonds. Each bond is made by removing a water molecule and broken by adding one back.</p>
      <p><b>Dehydration synthesis.</b> A hydroxyl group (–OH) is removed from one monomer and a hydrogen from the other. The two monomers bond covalently, and the OH and H leave together as one ${H2O}. Joining many monomers this way is <b>polymerization</b>.</p>
      <p><b>Hydrolysis</b> (“water splitting”) is the reverse. Water is added across the bond between two monomers: the H goes to one monomer, the OH to the other, and the covalent bond is broken. Digestion is hydrolysis.</p>
      <p>The figure runs the same film forward (water out) and backward (water in). A chain of <i>n</i> monomers has <i>n</i> − 1 bonds, so it released <i>n</i> − 1 water molecules as it formed, and takes up <i>n</i> − 1 to come apart.</p>
      <p><b>Worked example.</b> Glucose has a molar mass of ${M.MASS.glucose} g/mol; water, ${M.MASS.water}. Two glucose joined: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. The chain of ${M.POLY.n} in the figure: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>Cells use enzymes to speed both reactions. Building polymers takes energy; hydrolysis releases it.</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: 'Water out, water in',
  },
  {
    kicker: '1.4', title: 'Carbohydrates', sub: 'sugars, and chains of sugars',
    body: `
      <p class="lede"><b>Monosaccharides</b>, simple sugars such as glucose and fructose, are the monomers of carbohydrates. Covalent bonds join them into <b>polysaccharides</b>, complex carbohydrates that may be linear or branched.</p>
      <p>Two monosaccharides make a <b>disaccharide</b> (sucrose, lactose, maltose); hundreds to thousands make a polysaccharide. Carbohydrates are made only of C, H and O.</p>
      <p>Shape follows function:</p>
      <table class="data">
        <tr><th>polysaccharide</th><th>shape</th><th>job</th></tr>
        <tr><td>cellulose</td><td>linear</td><td>plant cell walls: chains lie side by side, hydrogen-bonded into strong fibers</td></tr>
        <tr><td>starch</td><td>linear and branched</td><td>energy store in plants</td></tr>
        <tr><td>glycogen</td><td>highly branched</td><td>energy store in animals (liver, muscle)</td></tr>
        <tr><td>chitin</td><td>linear</td><td>fungal cell walls, insect exoskeletons</td></tr>
      </table>
      <p>In the figure both chains add one sugar per growing end per step. The linear chain has one end. The branched chain has an end on every branch, so in the same time it gains far more sugars, and an enzyme can take them off as fast. That is why glycogen, heavily branched, is the store an animal draws on in a hurry.</p>
      <p>Even a small change in how the monomers are linked changes the molecule: humans digest starch, but no human enzyme hydrolyses cellulose.</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: 'One end, or many',
  },
  {
    kicker: '1.5', title: 'Saturated and unsaturated fats', sub: 'how a kink in a tail melts a fat',
    body: `
      <p class="lede"><b>Lipids</b> are mostly nonpolar, <b>hydrophobic</b> molecules: they don’t mix with water. What a lipid does depends on how its parts are put together.</p>
      <p>Many lipids are built from <b>fatty acids</b>: long hydrocarbon chains with a carboxyl group at one end. A fat (a <b>triglyceride</b>) is three fatty acids joined to glycerol by dehydration synthesis.</p>
      <p>A <b>saturated</b> fatty acid has only single bonds between its carbons: it holds as many hydrogens as it can, and its chain is straight. An <b>unsaturated</b> fatty acid has at least one carbon–carbon double bond, which puts a kink in the chain. The more double bonds, the more unsaturated it is.</p>
      <p>Straight chains pack tightly and attract each other along their whole length, so saturated fats are solid at room temperature (butter, lard). Kinked chains can’t pack, so unsaturated fats are liquid (olive oil). Four 18-carbon fatty acids:</p>
      <table class="data">
        <tr><th>fatty acid</th><th>C=C bonds</th><th>melting point (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>The more unsaturated a lipid is, the more liquid it is at a given temperature. Membranes rich in unsaturated tails stay fluid in the cold.</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: 'Straight tails pack; kinked tails don’t',
  },
  {
    kicker: '1.5', title: 'What lipids do', sub: 'store energy, signal, and build membranes',
    body: `
      <p class="lede">Fats, steroids and phospholipids are all lipids, and each does a different job.</p>
      <p><b>Fats</b> store energy and support cell function; under the skin of mammals they also insulate. A gram of fat yields about ${M.ENERGY.fat} kJ, more than twice the ${M.ENERGY.carb} kJ of a gram of carbohydrate. To store ${M.STORE} kJ takes ${Math.round(fatG)} g of fat but ${Math.round(carbG)} g of carbohydrate.</p>
      <p><b>Steroids</b> are lipids built of four fused carbon rings. Many are hormones (testosterone, estrogen, cortisol) that regulate growth and development, energy metabolism and homeostasis.</p>
      <p><b>Cholesterol</b> is a steroid that sits among the tails of animal cell membranes (blue in the figure) and gives them structural stability.</p>
      <p>A <b>phospholipid</b> has two fatty-acid tails and a head that carries a phosphate group. The head is polar, <b>hydrophilic</b>; the tails are nonpolar, hydrophobic. A molecule with both kinds of end is <b>amphipathic</b>.</p>
      <p>In water, phospholipids gather into a <b>lipid bilayer</b>: two sheets, heads facing the water on either side, tails hidden in between. Every cell’s plasma membrane, and the membranes of its organelles, is a bilayer like this. Small nonpolar molecules can slip through its interior; ions and large polar molecules can’t.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: 'A phospholipid bilayer',
  },
  {
    kicker: '1.6', title: 'Nucleic acids', sub: 'a strand of nucleotides, with two different ends',
    body: `
      <p class="lede">DNA and RNA store biological information as a sequence of monomers called <b>nucleotides</b>.</p>
      <p>Every nucleotide has three parts:</p>
      <ul>
        <li>a five-carbon <b>sugar</b>: <b>deoxyribose</b> in DNA, <b>ribose</b> in RNA;</li>
        <li>a <b>phosphate</b> group;</li>
        <li>a <b>nitrogenous base</b>: adenine (A), guanine (G), cytosine (C), and thymine (T) in DNA or uracil (U) in RNA.</li>
      </ul>
      <p>Covalent bonds link the phosphate of one nucleotide to the sugar of the next, making a <b>sugar–phosphate backbone</b> with the bases sticking out. The order of the bases along it is the information.</p>
      <p>The strand has direction. Its sugars’ carbons are numbered, and the two ends differ: the <b>5′ end</b> (“five prime”) has a free phosphate on the sugar’s 5′ carbon; the <b>3′ end</b> has a free hydroxyl on the sugar’s 3′ carbon.</p>
      <p>When a nucleic acid is made, each new nucleotide is joined to the <b>3′ end</b> of the growing strand, as in the figure. So strands always grow 5′ → 3′, and a sequence is written in that direction: 5′-${M.STRAND.seq}-3′.</p>`,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: 'A strand grows at its 3′ end',
  },
  {
    kicker: '1.6', title: 'The double helix', sub: 'antiparallel strands, paired bases',
    body: `
      <p class="lede">DNA is two strands wound into a <b>double helix</b>, running in opposite directions and held together by hydrogen bonds between their bases.</p>
      <p>The strands are <b>antiparallel</b>: one runs 5′ → 3′ up the helix, the other 5′ → 3′ down. The sugar–phosphate backbones are on the outside; the bases pair in the middle.</p>
      <p>Pairing is specific. <b>Adenine pairs with thymine</b> (A–T), by two hydrogen bonds; <b>guanine pairs with cytosine</b> (G–C), by three. So each strand fixes the sequence of the other: they are <b>complementary</b>. In RNA, adenine pairs with uracil (A–U).</p>
      <p>Because A always pairs with T and G with C, double-stranded DNA has as much A as T and as much G as C. Chargaff measured human DNA:</p>
      <table class="data">
        <tr><th>base</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>mole %</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Worked example.</b> If a DNA sample is 30% A, it is also 30% T; the other 40% is G and C in equal shares, 20% each.</p>
      <p>The ${HB.length} pairs in the figure, ${HB}, are ${f1(M.gcPercent(HB))}% G–C, held by ${M.hbTotal(HB)} hydrogen bonds. More G–C pairs means more hydrogen bonds, and a higher temperature needed to separate the strands.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>sugar</td><td>deoxyribose</td><td>ribose</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>strands</td><td>usually two</td><td>usually one</td></tr>
      </table>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: 'The double helix',
  },
  {
    kicker: '1.7', title: 'Proteins: chains of amino acids', sub: 'peptide bonds and R groups',
    body: `
      <p class="lede">A protein is one or more linear chains of <b>amino acids</b>, joined by covalent <b>peptide bonds</b>. A chain is a <b>polypeptide</b>.</p>
      <p>Every amino acid has a central carbon bonded to four things: a hydrogen, an <b>amine group</b> (–NH<sub>2</sub>), a <b>carboxyl group</b> (–COOH), and a variable <b>R group</b> (side chain). The twenty amino acids differ only in their R groups.</p>
      <p>A peptide bond forms by dehydration synthesis between the carboxyl of one amino acid and the amine of the next, releasing one ${H2O}. The chain has an <b>N-terminus</b> (a free amine) and a <b>C-terminus</b> (a free carboxyl), and grows at the C-terminus, as in the figure.</p>
      <p>R groups fall into three kinds by chemical property:</p>
      <table class="data">
        <tr><th>R group</th><th>behavior in water</th></tr>
        <tr><td>nonpolar (gray)</td><td>hydrophobic: clusters away from water</td></tr>
        <tr><td>polar (blue)</td><td>hydrophilic: hydrogen-bonds with water</td></tr>
        <tr><td>charged, ionic (red)</td><td>hydrophilic: attracts opposite charges</td></tr>
      </table>
      <p>How the R groups interact decides the shape, and so the function, of each region of the protein.</p>
      <p><b>Worked example.</b> A polypeptide of 300 amino acids has 299 peptide bonds; with residues of about ${M.RESIDUE.avg} daltons on average, it has a mass of about 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>`,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: 'A polypeptide grows',
  },
  {
    kicker: '1.7', title: 'Four levels of protein structure', sub: 'primary, secondary, tertiary, quaternary',
    body: `
      <p class="lede">The sequence of amino acids decides how a chain folds, and the folded shape decides what the protein does.</p>
      <p><b>Primary structure</b> is the sequence of amino acids, held by peptide bonds. It determines all the levels above it.</p>
      <p><b>Secondary structure</b> is local folding, held by hydrogen bonds between atoms of the <b>backbone</b> (not the R groups): coils called <b>α-helices</b> and folded <b>β-pleated sheets</b>.</p>
      <p><b>Tertiary structure</b> is the whole chain’s three-dimensional shape, held by interactions among R groups: hydrogen bonds, <b>hydrophobic interactions</b> (nonpolar R groups clustering inside, away from water), ionic bonds between charged R groups, and covalent <b>disulfide bridges</b> between two cysteines (red in the figure).</p>
      <p><b>Quaternary structure</b> is the arrangement of two or more polypeptides in one protein. Hemoglobin has four: two α chains of ${M.HEMOGLOBIN.alpha} amino acids and two β chains of ${M.HEMOGLOBIN.beta}.</p>
      <p>All four levels together give the protein its function. Heat, extreme pH or some chemicals break the weak bonds of the higher levels, and the protein unfolds and stops working: it is <b>denatured</b>. The peptide bonds of the primary structure survive.</p>
      <p>Change one amino acid and the folding can change. In sickle-cell hemoglobin, a single charged R group is replaced by a nonpolar one, and the protein sticks to its neighbors.</p>`,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: 'A protein folds, then denatures',
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: 'Liquid water: molecules jostling and tumbling, each hydrogen-bonded to some of its neighbors at any instant.', facts: () => [['O–O spacing', `about ${W.OO} Å`], ['H-bonds per molecule', 'up to 4']] },
  water: { text: 'One water molecule. Two polar covalent O–H bonds, bent at 104.5°. The oxygen pulls the shared electrons toward itself, so it carries a partial negative charge and each hydrogen a partial positive charge.', facts: () => [['O–H bond', `${W.OH} Å`], ['H–O–H angle', `${W.HOH}°`], ['electronegativity O, H', `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: 'Hydrogen bonds: each one links the δ+ hydrogen of one molecule to the δ− oxygen of another. Weak and short-lived, but there are so many that together they hold liquid water together.', facts: () => [['in view now', `${LIVE.hb}`], ['drawn when H···O is under', `${W.hbMax} Å`]] },
  dish: { text: 'The reservoir. The water in each tube is continuous with it.', facts: () => [] },
  tubes: { text: 'Glass is polar, so water adheres to it. The narrower the tube, the more glass there is per gram of water inside.', facts: () => M.CAP.radii.map(r => [`radius ${r} mm`, `rises ${f1(M.capHeight(r))} mm`]) },
  columns: { text: 'Adhesion pulls water up the glass at the edge; cohesion pulls the rest of the column up after it, until the column’s weight balances the pull.', facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: 'Water: 4.18 joules raise a gram 1 °C. Much of the heat goes into breaking hydrogen bonds rather than speeding the molecules up, so the temperature climbs slowly.', facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['heat in', `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: 'Ethanol: fewer hydrogen bonds per molecule, lower specific heat. The same heat warms it about 1.7 times as much.', facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: 'The six elements that make up most of the mass of living things. Each comes from the environment: carbon from CO₂, nitrogen, phosphorus and sulfur from ions in soil or water, or from food.', facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % of body mass`, `${p}`]) },
  build: { text: 'Each class of macromolecule uses its own set of elements. Watch which tiles send atoms: P only for nucleic acids and phospholipids, S only for proteins.', facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [['now building', C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: 'Monomers: the subunits a polymer is built from. Each one here has an –OH at one end and an –H on an oxygen at the other.', facts: s => [['in the chain', `${M.polyJoined(s.c) + 1}`]] },
  released: { text: 'Water. Dehydration synthesis takes an OH from one monomer and an H from the next: one water for every bond made. Hydrolysis spends one water for every bond broken.', facts: s => [['reaction', M.polyBuilding(s.c) ? 'dehydration synthesis' : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ['water released so far', `${M.polyJoined(s.c)}`]] },
  links: { text: 'The covalent bonds between monomers, each through an oxygen. Made by removing water, broken by adding it.', facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: 'A linear polysaccharide, like cellulose. One growing end: one sugar added per step.', facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: 'A branched polysaccharide, like glycogen. Every branch has an end, and every end can gain or lose a sugar at once.', facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: 'Saturated fatty acids: single bonds only, straight chains. They pack closely, so fats made of them are solid at room temperature.', facts: () => [['C=C bonds', '0'], ['stearic acid melts at', `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: 'Unsaturated fatty acids: each has a double bond that kinks the chain. They can’t pack, so the fat stays liquid.', facts: () => [['C=C bonds', '1 each'], ['oleic acid melts at', `${M.FATTY[1].mp} °C`]] },
  double: { text: 'A cis carbon–carbon double bond. It can’t rotate, so the chain stays bent there.', facts: () => [['bend (drawn)', `${M.KINK}°`]] },
  heads: { text: 'The heads carry a phosphate group and are polar, so they face the water on both sides of the membrane.', facts: () => [['per phospholipid', 'one head, two tails']] },
  tails: { text: 'Two fatty-acid tails per phospholipid, nonpolar. Hidden from water in the middle of the bilayer. Kinked unsaturated tails keep the membrane fluid.', facts: () => [] },
  chol: { text: 'Cholesterol, a steroid. Its small hydroxyl sits among the heads; its rigid rings among the tails, steadying an animal cell’s membrane.', facts: () => [] },
  bwater: { text: 'Water on both sides: the cytoplasm inside and the fluid outside the cell.', facts: () => [] },
  phosphates: { text: 'The phosphates link sugar to sugar: the 3′ carbon of one to the 5′ carbon of the next. Together with the sugars they form the backbone.', facts: s => [['nucleotides added', `${M.strandCycle(s.c)}`]] },
  sugars: { text: 'Deoxyribose, a five-carbon sugar. Its 5′ carbon carries the phosphate; its 3′ carbon carries the hydroxyl that the next nucleotide joins.', facts: () => [['in RNA', 'ribose']] },
  bases: { text: 'The bases carry the information: the sequence along the strand.', facts: () => [['sequence (repeating)', `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: 'The next nucleotide. It is joined to the free 3′ hydroxyl at the top of the strand, so the strand grows 5′ → 3′.', facts: s => [['next base', M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: 'One strand: a sugar–phosphate backbone with bases pointing inward, running 5′ → 3′ up the helix.', facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: 'The other strand, complementary and antiparallel: 5′ → 3′ down the helix.', facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: 'Base pairs: A with T by two hydrogen bonds (the white beads), G with C by three.', facts: () => [['base pairs', `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ['hydrogen bonds', `${M.hbTotal(HB)}`], ['per turn', `${M.HELIX.perTurn} bp`]] },
  backbone: { text: 'The backbone repeats amine nitrogen, central carbon, carboxyl carbon. Peptide bonds (red) join one amino acid’s carboxyl carbon to the next one’s nitrogen.', facts: s => [['amino acids added', `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: 'The R groups, one per amino acid: what makes each of the twenty different. Gray nonpolar, blue polar, red charged.', facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: 'Each peptide bond forms by dehydration synthesis: one water molecule per bond.', facts: () => [] },
  incomingAA: { text: 'The next amino acid. Its amine joins the carboxyl at the chain’s C-terminus.', facts: () => [] },
  chainA: { text: 'One polypeptide. Its sequence is the primary structure; it coils and pleats (secondary), folds into one shape (tertiary), and here pairs with a second chain (quaternary).', facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ['amino acids', `${M.FOLD.n}`]] },
  chainB: { text: 'A second polypeptide. Two or more chains in one protein are its quaternary structure.', facts: () => [] },
  hbonds2: { text: 'Hydrogen bonds between backbone atoms: every fourth amino acid in the helix, and across the two strands of the sheet. They make the secondary structure.', facts: () => [] },
  disulfide: { text: 'A disulfide bridge: a covalent bond between the sulfur atoms of two cysteine R groups, one kind of bond that holds tertiary structure.', facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
