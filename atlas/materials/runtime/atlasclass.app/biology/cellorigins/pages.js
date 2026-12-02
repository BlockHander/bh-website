// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: 'Chapter 9 · IB Biology HL', title: 'Origins of cells and viruses', sub: 'how life may have begun, and the particles that are not quite alive',
    body: `
      <p class="lede">Every cell today comes from another cell. So the first cells must have arisen some other way: from non-living chemistry, on a very different Earth, about four billion years ago.</p>
      <p>Nobody watched it happen, and no experiment has yet made a living cell from scratch. What biologists can do is test each step: can the molecules of life form without life? Can a molecule copy itself? Can membranes form on their own and hold such molecules together? The figure shows the kind of thing they have in mind: a <b>protocell</b>, a bubble of membrane holding RNA (red), that grows and divides.</p>
      <p>The second half of the chapter is about <b>viruses</b>: tiny, simple, not cells, unable to do anything outside a host, and yet among the most numerous and fastest-evolving things on Earth.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: 'A protocell growing and dividing',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'The early Earth', sub: 'four and a half billion years as one day',
    body: `
      <p class="lede">The Earth formed ${M.EARTH} billion years ago. Squeeze that into one day, and the evidence says life appeared early, well before breakfast.</p>
      <table class="data">
        <tr><th>event</th><th>billion years ago</th><th>on the clock</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>Our own species fills only the last ${f(M.LAST_SECONDS, 0)} seconds before midnight.</p>
      <p>The young Earth was hostile by today's standards: frequent volcanic eruptions and meteorite impacts, lightning, and an atmosphere of carbon dioxide, nitrogen and water vapor, probably with some methane, ammonia and hydrogen, but with <b>almost no free oxygen</b>. With no oxygen there was no ozone layer, so strong ultraviolet light reached the surface. Those sources of energy could drive chemical reactions that would not happen today, and with no oxygen to break them down, the organic molecules made could accumulate.</p>
      <p>A first cell needed four things to come together: molecules that <b>catalyze</b> reactions, molecules that <b>copy themselves</b>, structures that <b>assemble themselves</b>, and a <b>compartment</b> to keep them together. The next pages take them in turn.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: 'Earth’s history as a 24-hour clock',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'The Miller–Urey experiment', sub: 'the molecules of life without life',
    body: `
      <p class="lede">In 1952 Stanley Miller and Harold Urey asked whether the building blocks of life could form from simple gases with an energy source. They could.</p>
      <ul>
        <li>Water was boiled in one flask, the "ocean".</li>
        <li>The vapor mixed with ${M.MU.gases.join(', ')}, a guess at the early atmosphere, with no oxygen.</li>
        <li>Electrodes sparked continuously through the gases, standing in for lightning.</li>
        <li>A condenser cooled the mixture, and the liquid that collected ran back to the flask, so the system cycled for a week.</li>
      </ul>
      <p>The water turned brown, and in it were <b>amino acids</b>, including glycine and alanine, as well as other organic compounds. A 2008 re-analysis of samples Miller had stored found at least ${M.MU_AMINO} different amino acids.</p>
      <p><b>What it shows</b>: simple organic molecules can form from inorganic ones with an energy source. <b>What it does not</b>: geologists now think the early atmosphere was mostly carbon dioxide and nitrogen, which gives lower yields; and it does not explain how these small molecules joined into polymers, or how anything began to copy itself. Organic molecules also reach Earth in meteorites, and may have formed at hydrothermal vents on the sea floor.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: 'The Miller–Urey apparatus',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'The RNA world', sub: 'a molecule that is both gene and enzyme',
    body: `
      <p class="lede">In cells today, DNA stores information and proteins catalyze, and each is needed to make the other. Which came first? Perhaps neither: <b>RNA</b> can do both jobs.</p>
      <ul>
        <li>RNA stores information in its sequence of bases, and that sequence can be copied by complementary base pairing, A with U and G with C, as in the figure.</li>
        <li>Some RNAs are catalysts: <b>ribozymes</b>. The core of every ribosome, where peptide bonds are made, is RNA, not protein.</li>
      </ul>
      <p>The <b>RNA world</b> hypothesis is that early life used RNA for both: RNA molecules that catalyzed their own copying. Natural selection could then act on them, since the RNAs that copied best would become most common. DNA, more stable, and proteins, better catalysts, would have taken over later.</p>
      <p><b>The problem of accuracy.</b> Without proofreading, copying makes mistakes. If an early replicator made one error in every ${1 / M.FID.err} bases, the chance of copying a ${M.FID.length}-base RNA perfectly is:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>only about ${Math.round(M.P_PERFECT * 100)}%. Errors limit how long a self-copying molecule can be, and so how much information it can carry.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: 'An RNA template being copied',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'Protocells', sub: 'membranes that assemble themselves',
    body: `
      <p class="lede">A cell needs a boundary. Fatty acids form one by themselves.</p>
      <p>A fatty acid is <b>amphipathic</b>: a hydrophilic head and a hydrophobic tail. In water the tails cluster away from the water. Small groups form <b>micelles</b>, balls with the heads outward; at higher concentrations they form <b>vesicles</b>, hollow spheres with a <b>bilayer</b> wall, tails facing each other. Nothing has to build them: they assemble because that arrangement has the lowest energy.</p>
      <p>Experiments with fatty-acid vesicles show that they can:</p>
      <ul>
        <li>let small molecules such as nucleotides in, while holding RNA polymers inside;</li>
        <li>grow by taking up more fatty acids, and divide when stretched or shaken;</li>
        <li>form faster on clay particles, which also help RNA nucleotides join into chains.</li>
      </ul>
      <p>A compartment keeps an RNA together with what it makes, so a better replicator benefits its own copies: selection can act on the whole package. That is a <b>protocell</b>.</p>
      <p><b>Membrane for division.</b> When a spherical vesicle splits into two daughters with the same total volume, each has half the volume, so each radius falls by a factor of 2<sup>1/3</sup>. The total area of membrane needed rises:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>so it must grow about ${Math.round((M.AREA_GAIN - 1) * 100)}% more membrane before it can divide.</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: 'A micelle and a vesicle, in section',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'LUCA', sub: 'the last universal common ancestor',
    body: `
      <p class="lede">All life today shares features too detailed to have arisen separately, so all of it descends from one population of cells: <b>LUCA</b>, the last universal common ancestor.</p>
      <p>Shared by every living cell:</p>
      <ul>
        <li>DNA as the genetic material, with genes copied by complementary base pairing;</li>
        <li>the same genetic code (with very few small variants);</li>
        <li>ribosomes that translate mRNA into proteins from the same 20 amino acids;</li>
        <li>ATP as the energy currency, made by ATP synthase;</li>
        <li>a membrane of lipids around the cell.</li>
      </ul>
      <p>LUCA was not the first life. There were earlier forms, and probably other lines alive at the same time, but only LUCA's descendants survive. By comparing genes found in both bacteria and archaea, one 2016 study traced ${M.LUCA.families} families of proteins back to LUCA. They suggest it lived without oxygen, used hydrogen gas and carbon dioxide, and tolerated heat: much like microbes found today at <b>hydrothermal vents</b> on the deep sea floor. Estimates of when it lived range from about ${M.LUCA.age[0]} to ${M.LUCA.age[1]} billion years ago.</p>
      <p>From LUCA the tree splits into <b>bacteria</b> and <b>archaea</b>; <b>eukaryotes</b> arose later, from a merger of an archaeal cell with a bacterium that became the mitochondrion.</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: 'The tree of life from LUCA',
  },
  {
    kicker: 'A2.1 · IB Biology HL', title: 'Evidence for early life', sub: 'stromatolites and chemical traces',
    body: `
      <p class="lede">The earliest life left no bones or shells. The evidence is in rock: in structures microbes built, and in the chemistry of the carbon they left behind.</p>
      <p><b>Stromatolites</b> are layered mounds made by mats of microbes, mostly cyanobacteria. The sticky mat traps sediment; the microbes grow up through it to reach the light, and the layer beneath turns to stone, so the mound grows layer by layer, as in the figure. The oldest widely accepted fossil stromatolites, in Western Australia, are about ${M.EVENTS[3][1]} billion years old. Living ones still grow today, in a few very salty bays.</p>
      <p>Modern stromatolites grow about ${M.STROM.mm} mm a year, so a mound one meter tall represents:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Chemical traces.</b> Enzymes that fix carbon take up the lighter isotope, carbon-12, slightly faster than carbon-13, so carbon that passed through living things is enriched in carbon-12. Graphite with this signature is found in rocks about ${M.EVENTS[2][1]} billion years old. Some researchers claim tiny tube-like fossils from hydrothermal vent rocks that may be older still, but these finds are disputed.</p>
      <p>Evidence this old is always arguable: rocks are heated, squeezed and altered, and non-living processes can mimic some of these signs.</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: 'A stromatolite growing',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'Virus structure', sub: 'genes in a protein coat',
    body: `
      <p class="lede">A virus is not a cell. Outside a host it is an inert particle; inside one it takes over the cell's machinery to make copies of itself.</p>
      <p>Features shared by all viruses:</p>
      <ul>
        <li><b>small</b>: most are 20–300 nm across, much smaller than a bacterium;</li>
        <li><b>genetic material</b>: DNA or RNA, never both, with few genes;</li>
        <li>a <b>capsid</b>, a coat made of many copies of one or a few proteins (capsomeres);</li>
        <li>no cytoplasm, no ribosomes and no metabolism: few or no enzymes of their own;</li>
        <li>they reproduce only inside a host cell: <b>obligate</b> intracellular parasites.</li>
      </ul>
      <p>Some viruses also have an <b>envelope</b>, a layer of membrane taken from the host cell as they leave it, studded with viral glycoproteins that bind the next host cell. The figure shows a virus without an envelope (left) and one with (right), cut open to show the genome inside.</p>
      <table class="data">
        <tr><th>particle</th><th>size (nm)</th><th>fits along an E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: 'Two viruses, cut away',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'Diversity of viruses', sub: 'many shapes, many genomes',
    body: `
      <p class="lede">Beyond the shared features, viruses differ in almost everything: their genetic material, the shape of the capsid, whether there is an envelope, and what they infect.</p>
      <table class="data">
        <tr><th>virus</th><th>genome</th><th>capsid</th><th>envelope</th><th>hosts</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Genome</b>: DNA or RNA, single- or double-stranded, in one piece or several. Influenza carries its genes on 8 separate RNA pieces.</li>
        <li><b>Capsid</b>: helical (a rod or coil of protein around the nucleic acid), icosahedral (20 triangular faces), or complex, like the head-and-tail phages.</li>
        <li><b>Hosts</b>: every kind of organism has viruses. Those that infect bacteria are <b>bacteriophages</b>.</li>
        <li>Some carry an enzyme: HIV brings <b>reverse transcriptase</b>, which makes DNA from its RNA.</li>
      </ul>
      <p>This diversity is one reason most biologists think viruses did not all arise once, from a single ancestor, but several times.</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: 'A helical, an icosahedral and a complex virus',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'The lytic cycle', sub: 'infect, copy, burst',
    body: `
      <p class="lede">In the <b>lytic</b> cycle a virus enters a cell, uses it to make new viruses and kills it.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>A bacteriophage such as lambda or T4 binds to receptors on the bacterial cell wall and injects its DNA; the protein coat stays outside. The phage genes take over: the host's enzymes, ribosomes, ATP and nucleotides now make phage DNA and phage proteins. New phages are assembled, and a phage enzyme breaks down the cell wall from inside. The cell bursts (lyses).</p>
      <p>For T4 at body temperature the cycle takes about ${M.LYTIC.minutes} minutes, and each cell releases about ${M.LYTIC.burst} new phages (the figure shows ${M.LYTIC.shown}). Each can infect another cell, so after three rounds one phage could give:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>in about ${3 * M.LYTIC.minutes} minutes, which is why a phage can clear a bacterial culture in an afternoon.</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: 'A phage’s lytic cycle',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'The lysogenic cycle', sub: 'hiding in the host’s chromosome',
    body: `
      <p class="lede">Some phages, such as lambda, have a second option: instead of killing the cell at once, they become part of it.</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>After injection, the phage DNA is cut and joined into the host chromosome at a particular site. There it is a <b>prophage</b>: most of its genes are switched off by a repressor protein it makes. Each time the bacterium copies its chromosome and divides, the prophage is copied too, so after n divisions there are 2<sup>n</sup> cells carrying it, without a single new phage being made.</p>
      <p>When the cell is damaged, for example by ultraviolet light, the prophage is cut out again and enters the lytic cycle: a phage abandoning a host that may die anyway.</p>
      <p>Prophages can change their hosts. The toxin that makes <i>Vibrio cholerae</i> cause cholera is coded by genes on a prophage: strains without it are harmless.</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: 'A phage’s lysogenic cycle',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'Origins of viruses', sub: 'three hypotheses',
    body: `
      <p class="lede">Viruses leave no fossils, so their origins are argued from their genes and structure. There are three main ideas.</p>
      <ul>
        <li><b>Escape</b> (progressive): pieces of a cell's DNA or RNA, like plasmids or transposons, became able to move between cells and gained a protein coat.</li>
        <li><b>Reduction</b> (regressive): viruses descend from small cells that lived as parasites inside other cells and lost the genes they no longer needed. <b>Giant viruses</b> support this for some groups: mimivirus is about ${M.MIMI.nm} nm across with its fibers, bigger than some bacteria, with about ${big(M.MIMI.genes)} genes, including some for parts of the protein-making machinery.</li>
        <li><b>Virus-first</b>: viruses descend from self-copying molecules of the RNA world, older than cells.</li>
      </ul>
      <p>Two facts frame the debate. Viruses use the same genetic code as their hosts and depend on host ribosomes, which suggests that, as we know them, they evolved alongside or after cells. And viruses are so diverse, with almost no genes shared by all of them, that they probably arose more than once: different groups may have different origins.</p>
      <p>What they share is <b>convergent</b>: the same way of life, as small obligate parasites, reached from different starting points.</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: 'Escape, reduction and virus-first',
  },
  {
    kicker: 'A2.3 · IB Biology HL', title: 'Rapid evolution in viruses', sub: 'influenza and HIV',
    body: `
      <p class="lede">Viruses evolve faster than anything else we know, for three reasons: huge populations, very short generations, and high mutation rates, since RNA viruses copy their genes without proofreading.</p>
      <p><b>HIV.</b> Its reverse transcriptase makes about ${f(M.HIVR.rate * 1e5, 0)} errors per 100,000 nucleotides copied. With a genome of about ${big(M.HIVR.genome)} nucleotides:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>An untreated infection makes about 10<sup>10</sup> new viruses a day, so some ${big(M.PER_SITE)} of them carry a change at any given position. Mutants that resist a drug, or escape the person's antibodies, appear within days. That is why HIV is treated with a combination of drugs at once: a virus would need several rare mutations together to resist them all.</p>
      <p><b>Influenza.</b> Small mutations in the genes for the surface proteins hemagglutinin and neuraminidase change the antigens bit by bit (<b>antigenic drift</b>), so memory cells from earlier infections or vaccines recognize new strains less well. The figure shows a new variant spreading through a population as it escapes immunity. The vaccine is updated every year. Occasionally two strains infect the same cell, for example in a pig, and swap whole RNA pieces (<b>antigenic shift</b>), giving a virus with a surface almost nobody is immune to: the cause of flu pandemics such as those of 1957, 1968 and 2009.</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: 'A new antigen variant spreading',
  },
];

export const PLATES = {
  protocell: { text: 'A protocell: a self-assembled membrane around molecules that can copy themselves. It grows by taking up fatty acids and divides.', facts: () => [['membrane needed to divide', `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: 'RNA: it stores information in its base sequence, and some RNAs catalyze reactions, including copying RNA.', facts: () => [] },
  dial: { text: `The whole history of the Earth, ${M.EARTH} billion years, drawn as one 24-hour day.`, facts: s => [['billion years ago', f(age(s), 2)], ['clock time', M.hhmm(M.clockOf(age(s)))]] },
  events: { text: 'Events in the Earth’s history, placed at their time on the clock.', facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: 'The earliest evidence of life: chemical traces, then stromatolites. Both fall in the first quarter of the day.', facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: 'The clock hand: now sweeping from the Earth’s formation to today.', facts: s => [['billion years ago', f(age(s), 2)], ['clock time', M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: 'Boiling water, the "ocean": it provides water vapor, and the products wash back into it.', facts: () => [] },
  sparkflask: { text: 'The gases, the "atmosphere": methane, ammonia, hydrogen and water vapor, with no oxygen.', facts: () => [] },
  spark: { text: 'Electric sparks, standing in for lightning: the energy that breaks bonds so new ones can form.', facts: () => [] },
  tubes: { text: 'Glass tubing: the apparatus is sealed, so everything found came from the starting materials.', facts: () => [] },
  condenser: { text: 'The condenser: cold water cools the vapor so it condenses, like rain.', facts: () => [] },
  trap: { text: 'The products: amino acids and other organic molecules, collecting over the days of the run.', facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ['amino acids (2008 re-analysis)', `at least ${M.MU_AMINO}`]] },
  flow: { text: 'Circulation: blue, the gases and vapor; red, after the sparks, new organic molecules.', facts: () => [] },
  template: { text: 'The template strand: a sequence of bases. Each base pairs with one partner: A with U, G with C.', facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: 'The copy, built one nucleotide at a time by complementary base pairing. It is the template’s complement, not a duplicate.', facts: s => [['nucleotides added', `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: 'A ribozyme: a folded RNA that acts as an enzyme. Here it joins the new nucleotides.', facts: () => [] },
  micelle: { text: 'A micelle: a single layer of fatty acids curled into a ball, heads out, tails hidden inside.', facts: () => [] },
  bilayer: { text: 'A vesicle: a bilayer of fatty acids enclosing water. It forms by itself in water.', facts: () => [] },
  freefa: { text: 'Free fatty acids: they enter and leave the membrane; a vesicle grows when more join than leave.', facts: () => [] },
  inside: { text: 'Inside the vesicle: RNA is too big to leak out, but nucleotides can cross the leaky fatty-acid membrane.', facts: () => [] },
  luca: { text: 'LUCA: the last universal common ancestor of all life today. Not the first life, but the last ancestor all living things share.', facts: () => [['protein families traced to it', `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} billion years ago (estimates)`]] },
  bacteria: { text: 'Bacteria: prokaryotes; one of the two branches from LUCA.', facts: () => [] },
  archaea: { text: 'Archaea: prokaryotes, the other branch. Eukaryotes arose from within them.', facts: () => [] },
  eukarya: { text: 'Eukaryotes: from an archaeal cell that took in a bacterium, which became the mitochondrion.', facts: () => [] },
  mat: { text: 'The microbial mat: cyanobacteria grow up toward the light and trap sediment.', facts: () => [['growth', `about ${M.STROM.mm} mm a year`]] },
  layers: { text: 'Layers: each was once the surface, then buried and turned to stone.', facts: () => [['1 m takes', `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: 'Sediment grains settling onto the sticky mat.', facts: () => [] },
  rock: { text: 'Older rock beneath.', facts: () => [] },
  capsid: { text: 'The capsid: a coat of many identical protein subunits (capsomeres), often in an icosahedral arrangement.', facts: () => [] },
  genome: { text: 'The genome: DNA or RNA, never both, with a few to a few hundred genes.', facts: () => [] },
  envelope: { text: 'The envelope: membrane taken from the host as the virus left, with viral proteins in it.', facts: () => [] },
  spikes: { text: 'Spike proteins: glycoproteins that bind receptors on host cells. They are the antigens antibodies target.', facts: () => [] },
  scalebar: { text: 'The scale: most viruses are 20–300 nm across, well below the resolution of a light microscope.', facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: 'Tobacco mosaic virus: a rod of capsomeres in a helix around single-stranded RNA. It infects plants.', facts: () => [['length', '300 nm']] },
  adeno: { text: 'Adenovirus: an icosahedral capsid with fibers at its corners; double-stranded DNA. It causes colds.', facts: () => [['size', '90 nm']] },
  t4: { text: 'T4 phage: a head of DNA on a tail that injects it into E. coli. No envelope.', facts: () => [['size', '200 nm with tail']] },
  host: { text: 'The host bacterium: its chromosome is broken down and its machinery makes phage parts.', facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: 'The infecting phage: it binds the wall and injects its DNA; its coat stays outside.', facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: 'Phage DNA, copied many times by the host’s enzymes.', facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: 'New phages, assembled inside the cell and released when it bursts.', facts: s => [['now', M.lyticStep(s.c)], ['per cell', `about ${M.LYTIC.burst}`], ['cycle', `about ${M.LYTIC.minutes} min`]] },
  lcell: { text: 'The host bacterium: it grows and divides normally, carrying the prophage.', facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: 'The prophage: phage DNA built into the host chromosome, copied every time the cell divides.', facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: 'The phage: it injects its DNA, which joins the chromosome instead of taking over the cell.', facts: () => [] },
  escape: { text: 'Escape: a piece of a cell’s genetic material leaves it and gains a protein coat.', facts: () => [] },
  giant: { text: 'A giant virus: as big as a small bacterium, with genes for some protein-making machinery. Evidence for reduction.', facts: () => [['size', `about ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: 'Mycoplasma, one of the smallest bacteria, to scale beside the giant virus.', facts: () => [['size', 'about 300 nm']] },
  rnafirst: { text: 'Virus-first: self-copying RNAs from before cells, which later became parasites of them.', facts: () => [] },
  oldvar: { text: 'Virus particles with the old surface antigen: people’s memory cells recognize them, so they spread less.', facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: 'Virus particles with a new antigen, from a few mutations: they escape existing immunity and spread.', facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: 'The share of the population with the new variant, by generation (illustrative).', facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
