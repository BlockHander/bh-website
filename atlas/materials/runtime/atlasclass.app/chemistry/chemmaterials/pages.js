// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: 'Chapter 10', title: 'From models to materials', sub: 'bonding on a triangle, and what it builds',
    body: `
      <p class="lede">Ionic, covalent and metallic bonding are models, idealized limits. Real substances sit somewhere between them, and where a substance sits explains how it behaves as a material.</p>
      <p>The figure is a map of that in-between: the <b>bonding triangle</b>. Each substance’s place is found from two numbers, the average of its elements’ electronegativities and the difference between them. The red marker walks from salt to brass.</p>
      <p>This chapter, for IB Chemistry, reads the triangle, links bonding to properties, and then turns to two kinds of material built on purpose: alloys, which mix metals, and polymers, long chains built from small molecules, by addition and (HL) by condensation.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: 'The bonding triangle',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'The bonding triangle', sub: 'a continuum, not three boxes',
    body: `
      <p class="lede">Bonding is best described as a continuum. Ionic, covalent and metallic bonding are its three limits, and most substances lie between them.</p>
      <ul><li><b>Ionic:</b> electrons transferred; a lattice of ions. Elements with very different electronegativities: a metal and a non-metal.</li>
      <li><b>Covalent:</b> electrons shared in pairs between atoms. Non-metals, with high, similar electronegativities.</li>
      <li><b>Metallic:</b> electrons delocalized over a lattice of cations. Metals, with low, similar electronegativities.</li></ul>
      <p>The <b>bonding triangle</b> (van Arkel–Ketelaar triangle) places a binary substance by two coordinates, both from the electronegativities χ of its two elements:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Its corners are the extremes. Bottom left: caesium, the least electronegative element (${f(M.TRI.lo, 1)}), pure metallic bonding. Bottom right: fluorine, the most (${f(M.TRI.hi, 1)}), pure covalent bonding in F<sub>2</sub>. At the top, caesium fluoride, the largest possible difference (${f(M.TOP[1], 1)}), the most ionic.</p>
      <p>Moving up, bonding grows more ionic; along the bottom it runs from metallic to covalent. The regions shade into one another: polar covalent bonding fills the middle band. The lines in the figure (ionic above Δχ ≈ ${f(M.ZONE.ionic, 1)}) are only a reading aid.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: 'Three limits, one map',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Placing a substance', sub: 'two electronegativities, one point',
    body: `
      <p class="lede">To place a binary compound, look up the electronegativity of each element (the data booklet gives them to one decimal place), then find their average and their difference.</p>
      <p><b>Example.</b> Sodium chloride: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>High in the triangle: ionic.</p>
      <p><b>Example.</b> Aluminium chloride: average (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. A metal and a non-metal, yet it sits in the polar covalent band, and indeed AlCl<sub>3</sub> sublimes at a low temperature and forms Al<sub>2</sub>Cl<sub>6</sub> molecules: it behaves as a covalent substance, not an ionic one.</p>
      <table class="data">
        <tr><th>substance</th><th>average χ</th><th>Δχ</th><th>region</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>For an element the difference is 0 and it sits on the bottom edge. An alloy such as brass (${CuZn.f}) sits low on the left: average ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, metallic.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: 'Average across, difference up',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Properties from bonding', sub: 'why salt melts and copper conducts',
    body: `
      <p class="lede">A material’s properties follow from its bonding and structure: what holds its particles together, and whether anything in it is free to carry charge.</p>
      <table class="data">
        <tr><th>substance</th><th>bonding and structure</th><th>mp (°C)</th><th>conducts as a solid</th><th>as a liquid</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Molecular covalent</b> (I<sub>2</sub>): strong bonds inside each molecule, weak intermolecular forces between them. Low melting point, volatile; no ions or free electrons, so no conduction.</li>
      <li><b>Ionic</b> (NaCl): strong electrostatic attraction through a whole lattice. High melting point; brittle. The ions cannot move in the solid, so it conducts only when molten or dissolved.</li>
      <li><b>Metallic</b> (Cu): cations in a sea of delocalized electrons. Conducts as a solid and as a liquid; malleable and ductile.</li>
      <li><b>Covalent network</b> (SiO<sub>2</sub>): every atom held by strong covalent bonds in one giant structure. Very high melting point, hard, insoluble, no conduction.</li></ul>
      <p>In the figure the four are heated together. Iodine melts first at ${sol('iodine').mp} °C, sodium chloride at ${sol('salt').mp} °C (and its bulb lights: the ions are now free to move), copper at ${sol('copper').mp} °C (its bulb was lit all along), and silicon dioxide only at ${sol('silica').mp} °C.</p>
      <p>Materials are often chosen this way: a position in the triangle predicts the properties an application needs.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: 'Four solids heated together',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Alloys', sub: 'mixing metals to change their properties',
    body: `
      <p class="lede">An <b>alloy</b> is a mixture of a metal with other metals or with non-metals. Metallic bonding holds it together, delocalized electrons and all, so it still conducts; but its properties differ from those of the pure metal.</p>
      <p>In a pure metal the cations are all the same size, packed in regular layers. A force can make one layer slide over another without breaking the metallic bonding: the metal is malleable and ductile, but soft.</p>
      <p>Atoms of a different size, in an alloy, distort the layers. A layer can no longer slide smoothly past the next: the same push moves it only a little. So alloys are usually <b>harder and stronger</b> than their main metal. Some are also more resistant to corrosion, and many melt over a range of temperatures, often lower than the pure metal.</p>
      <table class="data">
        <tr><th>alloy</th><th>made of</th><th>used for</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>The added atoms may take the place of some of the metal’s own (zinc, radius ${M.RAD.Zn} pm, for copper, ${M.RAD.Cu} pm, in brass) or, if they are much smaller, fit in the gaps between them (carbon, ${M.RAD.C} pm, between iron atoms, ${M.RAD.Fe} pm, in steel). Either way the layers lose their regularity.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: 'Layers slide, layers jam',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Polymers', sub: 'long chains of repeating units',
    body: `
      <p class="lede">A <b>polymer</b> is a very large molecule, a macromolecule, built from many small molecules called <b>monomers</b> joined by covalent bonds. The part of the chain that repeats is the <b>repeating unit</b>.</p>
      <p>Natural polymers include proteins (from amino acids), starch and cellulose (from glucose) and DNA. Synthetic polymers, the plastics, include poly(ethene), PVC, nylon and polyesters.</p>
      <p>A sample of polymer is a mixture of chains of different lengths, so its relative molecular mass is an average.</p>
      <p><b>Example.</b> Poly(ethene) is made from ethene, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. A chain with <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} holds about</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Long, tangled chains held to each other by intermolecular forces give plastics their useful properties: low density, strength, flexibility, resistance to chemicals and to corrosion, and electrical insulation.</p>
      <p>The same stability is a problem: most synthetic polymers are not biodegradable. They persist for centuries in landfill and the oceans, and burning them can release toxic gases. Reducing their use, reusing and recycling them (sorted by the resin identification codes) all help.</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: 'Monomers join into a chain',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Addition polymers', sub: 'alkenes open their double bonds',
    body: `
      <p class="lede">Monomers with a carbon–carbon double bond can join without losing any atoms. The π bond of each C=C opens, and its electrons form new σ bonds to the neighbouring monomers: <b>addition polymerization</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>The polymer contains no C=C double bonds: the chain is held by C–C single bonds, and every atom of the monomers is still there. So the repeating unit has the same atoms, and the same <i>M</i><sub>r</sub>, as the monomer.</p>
      <table class="data">
        <tr><th>monomer</th><th>substituent X on CH<sub>2</sub>=CHX</th><th>polymer</th><th>uses</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>In the figure three ethene molecules (top) and three chloroethene molecules (bottom) polymerize: each π bond (red) opens, the C–C bond lengthens from ${f(1.34, 2)} Å to ${f(1.54, 2)} Å, and new bonds join the monomers.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: 'Ethene polymerizes',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry', title: 'Repeating units and monomers', sub: 'reading a polymer backwards',
    body: `
      <p class="lede">The repeating unit of an addition polymer is two carbon atoms long, the two that were double bonded in the monomer, with all their substituents. It is drawn in brackets with the bonds to the rest of the chain crossing the brackets, and a subscript <i>n</i>.</p>
      <p><b>From monomer to polymer.</b> Draw the monomer with its C=C horizontal and the substituents above and below. Turn the double bond into a single bond, add a bond out of each end, and bracket it.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>From polymer to monomer.</b> Find a two-carbon stretch of the main chain that repeats, take it out with its substituents, and put back the double bond between the two carbons. A chain –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– comes from propene, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Example.</b> A sample of PVC has an average <i>M</i><sub>r</sub> of ${M.PVC_MR.toLocaleString('en-US')}. Chloroethene, C<sub>2</sub>H<sub>3</sub>Cl, has <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, so each chain holds on average ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} repeating units.</p>
      <p>Different substituents give different properties: the polar C–Cl bonds of PVC attract neighbouring chains more strongly than poly(ethene)’s chains attract each other, so PVC is harder and more rigid.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: 'Chloroethene polymerizes',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry HL', title: 'Condensation polymers: polyesters', sub: 'each link gives off a small molecule',
    body: `
      <p class="lede">In <b>condensation polymerization</b>, monomers with two functional groups each join end to end, and every new link releases a small molecule, usually water (or HCl, from an acyl chloride).</p>
      <p>Each monomer must have a functional group at <i>both</i> ends, so the chain can keep growing in both directions.</p>
      <p>A <b>polyester</b> forms from a <b>dicarboxylic acid</b> and a <b>diol</b>. The –COOH of the acid and the –OH of the alcohol react: the acid loses its OH, the alcohol its H, and they leave together as water, while an <b>ester link</b> –COO– joins the monomers.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Example.</b> PET, used for drinks bottles and polyester fiber, is made from benzene-1,4-dicarboxylic acid (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) and ethane-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Each repeating unit forms with the loss of two water molecules:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>Unlike an addition polymer, the repeating unit has fewer atoms than the monomers that made it.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: 'An ester link, and water',
  },
  {
    kicker: 'Structure 2.4 · IB Chemistry HL', title: 'Polyamides and hydrolysis', sub: 'amide links, made and broken',
    body: `
      <p class="lede">A <b>polyamide</b> forms from a dicarboxylic acid and a <b>diamine</b>. The –COOH and the –NH<sub>2</sub> react, losing water, to form an <b>amide link</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Example.</b> Nylon-6,6 is made from hexanedioic acid (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) and hexane-1,6-diamine (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); each has six carbon atoms, hence the name. Its repeating unit has <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, so a chain of <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} holds about ${f(M.NYLON_N, 0)} of them.</p>
      <p>Hydrogen bonds between the N–H of one chain and the C=O of the next make polyamides strong: nylon for ropes and fabrics, Kevlar (with benzene rings in its chains) for protective vests.</p>
      <p>Proteins are natural polyamides: amino acids joined by amide (peptide) links. Starch and cellulose are condensation polymers of glucose.</p>
      <p>Condensation can be reversed. <b>Hydrolysis</b>, adding water across each link, usually with an acid or alkali or an enzyme, breaks a polyester or polyamide back into its monomers. The figure runs it at the end of each loop. That is how proteins are digested, and why condensation polymers can be broken down more readily than addition polymers.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: 'An amide link, made and hydrolyzed',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: 'The van Arkel–Ketelaar bonding triangle. Across: the average electronegativity of the two elements. Up: their difference.', facts: () => [['bottom left', `Cs (χ ${f(M.TRI.lo, 1)}): metallic`], ['bottom right', `F (χ ${f(M.TRI.hi, 1)}): covalent`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): ionic`]] },
  ionicZone: { text: 'A large difference in electronegativity: electrons are transferred, giving ions in a lattice.', facts: () => [['roughly', `Δχ above ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: 'Low average and small difference: two metals, or one. Electrons are delocalized over a lattice of cations.', facts: () => [['roughly', `average below ${f(M.ZONE.split, 1)}, Δχ below ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: 'High average and small difference: non-metals sharing electron pairs.', facts: () => [['roughly', `average above ${f(M.ZONE.split, 1)}, Δχ below ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: 'Seven substances, each placed by its two elements.', facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: 'The substance the marker is on now.', facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ['average χ', f(S.avg, 2)], ['Δχ', f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: 'The ionic limit: cations and anions in a lattice, held by electrostatic attraction in every direction.', facts: () => [['example', 'CsF, NaCl']] },
  metalModel: { text: 'The metallic limit: cations in a sea of delocalized electrons that belong to no one atom.', facts: () => [['example', 'Cs, Na']] },
  covModel: { text: 'The covalent limit: a pair of electrons shared equally between two identical atoms.', facts: () => [['example', 'F₂, Cl₂']] },
  plate: { text: 'A hot plate under all four samples, its temperature rising and falling.', facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. The bulb lights when it conducts.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [['melting point', `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ['conducts now', yes(M.conducts(S, T))]]; } }])),
  force: { text: 'The same force on the top layers of both samples.', facts: () => [] },
  pure: { text: 'A pure metal: identical cations in regular layers. Pushed, the layers slide over each other and the metallic bonding re-forms: malleable and ductile.', facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: 'An alloy: atoms of another size (blue) distort the layers, so they cannot slide past each other easily. Harder and stronger.', facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: 'A polymer: monomers joined into one long chain by covalent bonds.', facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [['monomers joined', `${n}`], ['Mr (as poly(ethene))', `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: 'Monomers: small molecules (here ethene, CH₂=CH₂) waiting to join a chain.', facts: () => [['Mr of ethene', f(M.M_ETHENE, 2)]] },
  piBonds: { text: 'The π bond of each C=C double bond. In addition polymerization it breaks, and its electrons form the new bonds between monomers.', facts: s => [['π bond left', `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: 'New C–C σ bonds joining each monomer to the next.', facts: () => [['C–C length', '1.54 Å'], ['C=C length', '1.34 Å']] },
  repeat: { text: 'The repeating unit: the two carbons of one monomer with their substituents, bracketed, with the bonds to the chain crossing the brackets.', facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: 'Ethene polymerizing to poly(ethene).', facts: () => [['monomer Mr', f(M.M_ETHENE, 2)], ['repeating unit Mr', f(M.M_ETHENE, 2)]] },
  pvc: { text: 'Chloroethene (vinyl chloride) polymerizing to PVC.', facts: () => [['monomer Mr', f(M.M_VC, 2)], ['repeating unit Mr', f(M.M_VC, 2)]] },
  water: { text: 'The OH of the acid and an H from the alcohol or amine leave together as a water molecule: a condensation.', facts: s => [['water given off', M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : 'not yet'], ['Mr of water', f(M.M_WATER, 2)]] },
  links: { text: 'The links the condensation makes: an ester link –COO– in a polyester, an amide link –CONH– in a polyamide. Hydrolysis breaks them again.', facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : 'not formed']] },
  ester: { text: 'A dicarboxylic acid (grey) and a diol (white) forming an ester link.', facts: () => [['PET repeating unit Mr', f(M.PET_UNIT, 2)]] },
  amide: { text: 'A dicarboxylic acid (grey) and a diamine (white) forming an amide link.', facts: () => [['nylon-6,6 repeating unit Mr', f(M.NYLON_UNIT, 2)]] },
};
