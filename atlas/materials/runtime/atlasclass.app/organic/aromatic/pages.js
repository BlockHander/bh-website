// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: 'Chapter 8', title: 'Conjugated and aromatic compounds', sub: 'benzene and its reactions',
    body: `
      <p class="lede">When p orbitals line up along a chain or around a ring, their π electrons spread over all of them. That spreading, <b>conjugation</b>, lowers the energy. In benzene it goes furthest: six p orbitals in a closed ring, six π electrons shared equally.</p>
      <p>The figure shows benzene’s six p orbitals and the π cloud they make, a ring of electron density above and below the flat hexagon. All six C–C bonds are the same length, 140 pm, between a single and a double bond.</p>
      <p>This chapter covers conjugated dienes and the Diels–Alder reaction, why benzene is unusually stable, the rule that says which rings are aromatic, and how benzene reacts: by substitution, keeping its ring, rather than addition.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: 'Benzene’s π system',
  },
  {
    kicker: '8.1', title: 'Conjugated dienes', sub: 'and the Diels–Alder reaction',
    body: `
      <p class="lede">In buta-1,3-diene the two C=C bonds are separated by one single bond, so all four p orbitals overlap. The diene is more stable than two isolated double bonds, and it reacts as one unit.</p>
      <p><b>Adding HBr</b> gives an allylic cation, its + shared by two carbons, so bromide can bond at either: <b>1,2-addition</b> or <b>1,4-addition</b>. At low temperature the 1,2 product forms faster (kinetic control); warmer, the additions reverse and the more stable 1,4 product, with the more substituted C=C, builds up (thermodynamic control).</p>
      <p><b>The Diels–Alder reaction</b> joins a diene and an alkene (the <b>dienophile</b>) into a cyclohexene, in one step: three π bonds become two new σ bonds and one new π bond.</p>
      <ul>
        <li>The diene must be <b>s-cis</b>, both ends on the same side, as drawn.</li>
        <li>It is fastest with an electron-poor dienophile, one carrying C=O or C≡N.</li>
        <li>Both new bonds form on one face of each partner, so groups that are cis on the dienophile stay cis in the ring.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: 'A Diels–Alder reaction',
  },
  {
    kicker: '8.2', title: 'Benzene’s stability', sub: 'more than three double bonds',
    body: `
      <p class="lede">Hydrogenating cyclohexene to cyclohexane releases ${M.HH.cyclohexene} kJ/mol. If benzene were cyclohexa-1,3,5-triene, three isolated C=C, it would release three times that: ${M.expected()} kJ/mol.</p>
      <p>It releases only ${M.HH.benzene} kJ/mol. Benzene starts ${M.resonance()} kJ/mol lower than expected (the gap in red): its <b>resonance energy</b>, or aromatic stabilization.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>The two Kekulé structures are not two molecules flipping back and forth: the real benzene is a single structure, with its π electrons spread evenly around the ring.</p>
      <p>The stability shows in its chemistry. Bromine adds to an alkene at once, but leaves benzene alone unless a catalyst is present, and even then it substitutes an H rather than adding, because adding would break the aromatic ring.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: 'Heats of hydrogenation',
  },
  {
    kicker: '8.3', title: 'Aromaticity: Hückel’s rule', sub: '4n + 2 π electrons',
    body: `
      <p class="lede">A ring is <b>aromatic</b> if it is cyclic, flat, conjugated all the way round (a p orbital on every ring atom), and holds</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>for a whole number <i>n</i> = 0, 1, 2…: that is, 2, 6, 10, 14… With 4<i>n</i> π electrons (4, 8…) a flat ring is <b>antiaromatic</b>, less stable than an open chain.</p>
      <p><b>Why.</b> The Frost circle gives the π energy levels: draw the ring as a polygon, one corner down, inside a circle; each corner is a level. Below the middle line, bonding; above, antibonding. Six-membered benzene has one low level and two paired ones: six electrons fill them exactly. Cyclobutadiene’s four electrons leave two unpaired in a nonbonding pair of levels.</p>
      <p><b>Ions and heterocycles count too.</b> The cyclopentadienyl anion has 6 π electrons and is aromatic, which is why cyclopentadiene is unusually acidic (pKa about 16). In pyridine the N’s lone pair points out of the ring and is not counted; in pyrrole the N’s lone pair is part of the six.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: 'Rings and their Frost circles',
  },
  {
    kicker: '8.4', title: 'Electrophilic aromatic substitution', sub: 'add, then give back the H',
    body: `
      <p class="lede">Benzene’s π electrons attack a strong electrophile, E<sup>+</sup>. The ring briefly loses its aromaticity, then gets it back by losing H<sup>+</sup>. Net: E replaces H.</p>
      <ol>
        <li><b>Attack</b> (slow): a π pair bonds to E<sup>+</sup>. That carbon becomes sp³, and the + is shared over the other five: the <b>σ complex</b> (arenium ion).</li>
        <li><b>Loss of H<sup>+</sup></b> (fast): a base takes the H from the sp³ carbon, and the aromatic ring returns.</li>
      </ol>
      <p>The electrophile is made from the reagents:</p>
      <ul>
        <li><b>Nitration</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Halogenation</b>: Br<sub>2</sub> with FeBr<sub>3</sub>, or Cl<sub>2</sub> with FeCl<sub>3</sub>.</li>
        <li><b>Sulfonation</b>: SO<sub>3</sub> in H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Friedel–Crafts alkylation</b> (RCl, AlCl<sub>3</sub>): the carbocation can rearrange, and the product, more reactive than benzene, can react again.</li>
        <li><b>Friedel–Crafts acylation</b> (RCOCl, AlCl<sub>3</sub>): an acylium ion, which does not rearrange; the ketone made deactivates the ring, so it stops at one.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: 'Nitration through the σ complex',
  },
  {
    kicker: '8.5', title: 'Substituent effects', sub: 'faster or slower, and where',
    body: `
      <p class="lede">A group already on the ring changes two things: how fast the ring reacts, and where the new group goes.</p>
      <p><b>Activating, ortho/para</b>: groups that give electrons to the ring, by lone pairs (–OH, –NH<sub>2</sub>, –OR) or by induction (alkyl). For ortho or para attack, one form of the σ complex puts the + right next to the group, where it is stabilized. Nitrating phenol: ${D('phenol').o}% ortho, ${D('phenol').p}% para. Toluene: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Deactivating, meta</b>: groups that pull electrons out (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). Ortho or para attack would put the + next to a group that is already electron-poor, so meta wins by default. Nitrobenzene: ${D('nitrobenzene').m}% meta.</p>
      <p><b>Halogens</b> are the exception: they pull electrons inductively, so they deactivate, but their lone pairs still steer ortho/para. Chlorobenzene: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>In planning a synthesis, order matters: to make m-bromonitrobenzene, nitrate first, then brominate.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: 'Where nitration goes',
  },
];

export const PLATES = {
  ring: { text: 'Benzene: six sp² carbons, each with one H, in a flat hexagon.', facts: () => [['C–C', '140 pm, all six'], ['π electrons', '6']] },
  porb: { text: 'The six p orbitals, one per carbon, all parallel.', facts: () => [] },
  pi: { text: 'The π cloud: six electrons in rings of density above and below the plane.', facts: () => [] },
  dienes: { text: 'Buta-1,3-diene (ends in red) and ethylene (blue) closing into cyclohexene.', facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ['new σ bonds', '2']] },
  heats: { text: 'Heat released when each adds H₂ to make cyclohexane, with what three isolated C=C would give.', facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Benzene’s heat of hydrogenation: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: 'The gap between the expected and the measured heat: benzene’s aromatic stabilization.', facts: () => [['resonance energy', `${M.resonance()} kJ/mol`]] },
  m0: { text: 'Cyclohexene: one C=C.', facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: 'Cyclohexa-1,3-diene: two conjugated C=C.', facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: 'Benzene.', facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: 'Benzene: six p orbitals, six π electrons. Aromatic.', facts: () => [['4n + 2', 'n = 1']] },
  cyclobutadiene: { text: 'Cyclobutadiene: four π electrons. Antiaromatic, and too unstable to keep.', facts: () => [['π electrons', '4']] },
  cp: { text: 'The cyclopentadienyl anion: five p orbitals, six π electrons. Aromatic.', facts: () => [['π electrons', '6']] },
  pyridine: { text: 'Pyridine: like benzene with one CH replaced by N. Its lone pair lies in the ring’s plane, outside the π system.', facts: () => [['π electrons', '6']] },
  pyrrole: { text: 'Pyrrole: the N’s lone pair is part of the six π electrons.', facts: () => [['π electrons', '6']] },
  frost: { text: 'The Frost circle: the ring drawn corner-down inside a circle; each corner is a π energy level.', facts: () => [] },
  electrons: { text: 'The π electrons in those levels, two per level, lowest first.', facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ['π electrons', `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: 'Benzene and the nitronium ion (N in red). The H that leaves is in blue.', facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: 'The σ complex: the + spread over five carbons (red), the sixth sp³ with both H and NO₂.', facts: () => [['aromatic', 'no, briefly'], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. The ring carbons where NO₂ mostly goes are red.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: 'The share of each nitration product, from OpenStax Table 16.1.', facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ['o / m / p', `${d.o} / ${d.m} / ${d.p}`]]; } },
};
