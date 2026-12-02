// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Protein sorting', sub: 'signal sequences, nuclear pores and the ER',
    body: `
      <p class="lede">A human cell makes about ten thousand kinds of protein, almost all of them on ribosomes in the cytosol. Each must end up in the right compartment, and each carries its own address.</p>
      <p>The address is a <b>signal sequence</b>: a short stretch of amino acids that a receptor recognizes. Günter Blobel worked this out for proteins entering the ER and won the 1999 Nobel Prize for it.</p>
      <p>This chapter maps the compartments, reads the signals, and follows three kinds of entry: through the nuclear pore, into the ER as the protein is made, and into mitochondria after it is made.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: 'A cell’s compartments',
  },
  {
    kicker: '3.1', title: 'Compartments', sub: 'a cell of rooms',
    body: `
      <p class="lede">A eukaryotic cell is divided by membranes into compartments, each with its own set of proteins and its own chemistry: the lysosome is acid, the ER oxidizing, the cytosol reducing.</p>
      <p>In a liver cell (hepatocyte) of about ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>compartment</th><th>% of volume</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>It holds about ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. With ${M.VOLUME[1][1]}% of the volume shared by ${big(M.COUNTS[0][1])} mitochondria, each is about ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>Proteins move between compartments in three ways:</p>
      <table class="data">
        <tr><th>way</th><th>between</th><th>how</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>The ER, Golgi, endosomes and lysosomes form one <b>endomembrane system</b> connected by vesicles (chapter 4). Mitochondria, plastids and peroxisomes stand apart: their proteins come straight from the cytosol.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: 'Volume by compartment',
  },
  {
    kicker: '3.2', title: 'Signal sequences', sub: 'addresses written in amino acids',
    body: `
      <p class="lede">A signal is read by its character, not its exact letters: many different ER signals work, as long as they have a run of hydrophobic residues. Move a signal onto another protein and that protein goes where the signal says.</p>
      <table class="data">
        <tr><th>to</th><th>where in the chain</th><th>example</th><th>what it is</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>The examples, in one-letter code: an ER signal sequence; KDEL (Lys-Asp-Glu-Leu); the presequence of yeast cytochrome <i>c</i> oxidase subunit IV, with ${M.POS(M.SIGNALS[2].seq)} positive residues and ${M.NEG(M.SIGNALS[2].seq)} negative ones; the nuclear localization signal (NLS) of the SV40 virus’s large T antigen; and the peroxisomal SKL.</p>
      <p>Some signals are cut off once used (the ER signal, the mitochondrial presequence); others stay, because they must keep working (the NLS: a nucleus re-forms after every mitosis and its proteins must be imported again). A protein with no signal stays in the cytosol.</p>
      <p>Mistakes have consequences. In primary hyperoxaluria type 1, a mutation gives the liver enzyme AGT a mitochondrial signal on top of its peroxisomal one; it goes to mitochondria, where it cannot work.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: 'Five signals, five destinations',
  },
  {
    kicker: '3.3', title: 'The nuclear pore', sub: 'gated transport and the Ran cycle',
    body: `
      <p class="lede">The nuclear envelope is two membranes, perforated by ${M.NPC.pores} <b>nuclear pore complexes</b> in a typical mammalian cell. Each pore (${M.NPC.mass} in vertebrates) is built from about ${M.NPC.nups} kinds of nucleoporin in ${M.NPC.fold}-fold rings.</p>
      <p>Small molecules diffuse through freely. Above about ${M.NPC.free} kDa, diffusion through the pore’s mesh of disordered, FG-repeat nucleoporins becomes very slow, and proteins need an escort: a <b>nuclear import receptor</b> (importin) that binds the cargo’s NLS and slips through the mesh.</p>
      <p>What makes import one-way is a small GTPase, <b>Ran</b>. Its exchange factor sits on chromatin, so Ran in the nucleus is mostly Ran-GTP; its GTPase-activating protein is in the cytosol, so Ran there is Ran-GDP. In the figure:</p>
      <table class="data">
        <tr><th>step</th><th></th></tr>
        <tr><td>1</td><td>importin binds the cargo in the cytosol</td></tr>
        <tr><td>2</td><td>the pair crosses the pore</td></tr>
        <tr><td>3</td><td>Ran-GTP binds importin in the nucleus, and the cargo is let go</td></tr>
        <tr><td>4</td><td>importin–Ran-GTP returns to the cytosol</td></tr>
        <tr><td>5</td><td>GTP is hydrolyzed; Ran-GDP lets importin go, ready for the next cargo</td></tr>
      </table>
      <p>Export runs the same cycle the other way: exportins bind their cargo only together with Ran-GTP, in the nucleus, and drop it when the GTP is hydrolyzed in the cytosol. Either way, the energy is GTP, and the direction comes from where Ran-GTP is.</p>
      <p>The traffic is heavy. A human cell copying its ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> base pairs needs about ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> new histones (${M.HIST.perNuc} per ${M.HIST.bp} bp), all imported during an ${M.HIST.sHours}-hour S phase: with 3,500 pores, about ${big(M.histPerPoreMin(3500))} histones per pore every minute.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: 'Import through a nuclear pore',
  },
  {
    kicker: '3.4', title: 'Into the ER', sub: 'co-translational import',
    body: `
      <p class="lede">Proteins bound for the ER, the Golgi, lysosomes, the plasma membrane or outside the cell all start the same way: they are threaded into the ER while they are still being made.</p>
      <p>As the N-terminal signal sequence leaves the ribosome, the <b>signal recognition particle</b> (SRP) binds it and pauses translation. SRP takes the ribosome to the <b>SRP receptor</b> on the ER membrane, which hands it to the <b>Sec61 translocon</b>, a pore of ${M.SEC61.helices} helices. SRP leaves, translation resumes, and the chain grows straight through the pore into the ER lumen. <b>Signal peptidase</b> cuts off the signal.</p>
      <p>The ribosomes doing this make the “rough” ER rough. A ribosome is not committed in advance: the same ribosome makes cytosolic and ER proteins, depending on whether the protein it is making has a signal.</p>
      <p>Membrane proteins are made in the same machine. A second hydrophobic stretch, a <b>stop-transfer</b> sequence, halts threading; the translocon opens sideways and lets that stretch into the bilayer, where it stays as a membrane-spanning helix. Internal <b>signal-anchor</b> sequences start threading in either orientation. Alternating start and stop signals weave a multipass protein back and forth, so its topology is written in its sequence.</p>
      <p>In the lumen, new proteins are folded by chaperones (BiP), get disulfide bonds from protein disulfide isomerase, and most get an N-linked oligosaccharide of 14 sugars on asparagines in the sequence Asn-X-Ser/Thr. Misfolded ones are sent back to the cytosol and destroyed in proteasomes; if they pile up, the <b>unfolded protein response</b> slows translation and makes more chaperones.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: 'A protein threading into the ER',
  },
  {
    kicker: '3.5', title: 'Mitochondria and peroxisomes', sub: 'import after translation',
    body: `
      <p class="lede">Mitochondria keep a small genome of their own, ${big(M.MITO.mtDNA)} base pairs in humans with ${M.MITO.genes} genes, but it encodes only ${M.MITO.mtProteins} proteins. About ${big(M.MITO.proteome)} others are made in the cytosol and imported: ${f(M.IMPORTED * 100, 0)}% of the mitochondrial proteome.</p>
      <p>They are imported after translation, unfolded. Cytosolic chaperones keep the precursor from folding; its N-terminal <b>presequence</b>, an amphipathic helix with positive charges on one face, is recognized by the <b>TOM</b> complex in the outer membrane. The chain threads through TOM, and then through <b>TIM23</b> in the inner membrane, where two energy sources pull it in:</p>
      <table class="data">
        <tr><th>source</th><th>what it does</th></tr>
        <tr><td>the membrane potential (≈ ${M.DPSI} mV, matrix negative)</td><td>pulls the positive presequence across the inner membrane</td></tr>
        <tr><td>ATP, used by matrix Hsp70</td><td>ratchets the rest of the chain in</td></tr>
      </table>
      <p>In the matrix, a processing peptidase cuts off the presequence and the protein folds. Other routes, through the same TOM complex, put proteins into the outer membrane (the β-barrel insertion machinery), the intermembrane space or the inner membrane.</p>
      <p><b>Peroxisomes</b> import their proteins already folded, even as oligomers, through a pore made by their receptor PEX5 itself. Their signals are the C-terminal SKL (PTS1) or an N-terminal PTS2. In Zellweger syndrome a peroxin is missing, the peroxisomes are empty shells, and very-long-chain fatty acids build up.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: 'Through two membranes into the matrix',
  },
];

export const PLATES = {
  cellComp: { text: 'A cell cut open: the nucleus, the rough ER round it, the Golgi stack, mitochondria, and small peroxisomes, lysosomes and endosomes.', facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: 'The share of a hepatocyte’s volume in each compartment, counted in as the figure runs.', facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: 'Where each chain is bound: the ER, back to the ER, a mitochondrion, the nucleus, a peroxisome.', facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: 'Five proteins with their signals in red: at the N-terminus, at the C-terminus, or inside the chain.', facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: 'Two membranes, the outer one continuous with the ER, joined round each pore.', facts: () => [['pores per nucleus', M.NPC.pores]] },
  npc: { text: 'Rings and spokes of nucleoporins round a central channel lined with disordered FG repeats.', facts: () => [['mass', M.NPC.mass], ['kinds of nucleoporin', `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: 'Importin (blue) carries a cargo with an NLS (red) through the pore and lets it go in the nucleus.', facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: 'Ran-GTP in the nucleus pulls importin off its cargo; GTP hydrolysis in the cytosol frees importin again.', facts: () => [['GEF (makes Ran-GTP)', 'on chromatin, in the nucleus'], ['GAP (makes Ran-GDP)', 'in the cytosol']] },
  erMembrane: { text: 'The ER membrane, continuous with the outer nuclear membrane.', facts: () => [['lumen', 'oxidizing, rich in chaperones']] },
  translocon: { text: 'Sec61: a channel through the membrane, plugged when idle, with a lateral gate that lets helices into the bilayer.', facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: 'An 80S ribosome translating the mRNA; it docks on the translocon so the chain exits straight into the pore.', facts: () => [['subunits', '60S + 40S']] },
  srp: { text: 'SRP binds the signal as it emerges, pauses translation, and brings the ribosome to its receptor.', facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: 'The growing chain threads through the translocon; signal peptidase removes the signal (red) in the lumen.', facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: 'The outer membrane, the intermembrane space, and the inner membrane, positive outside and negative in the matrix.', facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: 'TOM (outer membrane) and TIM23 (inner membrane), lined up at a contact site.', facts: () => [['TOM', 'Translocase of the Outer Membrane'], ['TIM', 'Translocase of the Inner Membrane']] },
  precursor: { text: 'An unfolded precursor led by its presequence (red); in the matrix the presequence is cut off and the protein folds.', facts: s => [['step', M.mitoStep(s.c)]] },
};
