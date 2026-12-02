// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: 'Chapter 12', title: 'Transition elements', sub: 'sublevels, complexes and color',
    body: `
      <p class="lede">The transition elements are the metals of the d-block whose atoms or ions have a partly filled d sublevel. That one feature explains why they have several oxidation states, form complex ions, make colored compounds and are often magnetic.</p>
      <p>In the figure, a copper(II) ion gathers six water molecules, each donating a pair of electrons to it. Then four chloride ions take their place, and then a silver ion holds two ammonia molecules: three complex ions, three shapes.</p>
      <p>This chapter, for IB Chemistry at higher level, starts with the evidence for sublevels in first ionization energies, then follows the first row of the d-block: its electron configurations, its oxidation states, its complex ions, why those complexes are colored, and why some of them are drawn into a magnetic field.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: 'Three complex ions',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'Dips in ionization energy', sub: 'evidence for sublevels',
    body: `
      <p class="lede">Across period 3 the first ionization energy rises, because nuclear charge grows while the electrons removed are in the same shell. But it falls twice: from magnesium to aluminum, and from phosphorus to sulfur.</p>
      <p><b>Mg → Al</b> (${P('Mg').ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, down ${M.DIPS.Al}). Magnesium’s outer electrons are 3s<sup>2</sup>; aluminum’s first electron removed is 3p<sup>1</sup>. The 3p sublevel is higher in energy than 3s, and a 3p electron is partly shielded by the 3s electrons, so it is easier to remove.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, down ${M.DIPS.S}). Phosphorus has 3p<sup>3</sup>, one electron in each 3p orbital. Sulfur’s fourth 3p electron must pair up in an orbital that is already occupied. Repulsion between the paired electrons makes it easier to remove.</p>
      <p>Neither dip would happen if a shell were a single energy level. They are evidence that each shell is divided into <b>sublevels</b> (s, p, d…) and that each sublevel is a set of orbitals holding two electrons each. The same pattern appears in period 2, from Be to B and from N to O.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: 'Period 3: up, with two dips',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'The first row of the d-block', sub: 'filling 3d after 4s',
    body: `
      <p class="lede">From scandium (<i>Z</i> = 21) to zinc (<i>Z</i> = 30), electrons go into the 3d sublevel, after 4s has filled: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> for Sc up to [Ar] 3d<sup>10</sup> 4s<sup>2</sup> for Zn.</p>
      <p>Two atoms break the pattern. Chromium is ${M.config(D('Cr'))}, not 3d<sup>4</sup> 4s<sup>2</sup>, and copper is ${M.config(D('Cu'))}, not 3d<sup>9</sup> 4s<sup>2</sup>. A half-filled or full 3d sublevel, with the 3d and 4s energies so close, gives the lower-energy arrangement.</p>
      <p>When these atoms form ions, the <b>4s electrons are lost first</b>, because once 3d is occupied, 4s is the higher-energy, outer sublevel:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>So the ions of the first row differ only in how many 3d electrons they have, and that number, d<sup><i>n</i></sup>, decides their color and magnetism.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: 'Scandium to zinc',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'What makes a transition element', sub: 'an incomplete d sublevel',
    body: `
      <p class="lede">A <b>transition element</b> has an incomplete d sublevel in its atom or in one of its common ions.</p>
      <p>Scandium (3d<sup>1</sup>) qualifies by its atom, even though its only ion, Sc<sup>3+</sup>, has no d electrons. Zinc does not: its atom is 3d<sup>10</sup> 4s<sup>2</sup> and its only ion, Zn<sup>2+</sup>, is 3d<sup>10</sup>. Zinc compounds are white, and zinc has a single oxidation state.</p>
      <p>The incomplete d sublevel gives the characteristic properties:</p>
      <ul><li><b>variable oxidation states</b> (next page);</li>
      <li><b>complex ions</b>, with ligands bonded to the metal ion;</li>
      <li><b>colored compounds</b>, from electron transitions between split d orbitals;</li>
      <li><b>catalytic activity</b>: Fe in the Haber process, V<sub>2</sub>O<sub>5</sub> in the Contact process, Ni in hydrogenation, MnO<sub>2</sub> decomposing H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>magnetic properties</b>, from unpaired d electrons.</li></ul>
      <p>Like other metals, they are also dense, hard and high-melting, with delocalized electrons from both 4s and 3d.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: 'Zinc, the exception',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'Variable oxidation states', sub: '4s and 3d electrons, close in energy',
    body: `
      <p class="lede">The 4s and 3d sublevels are close in energy, so a transition element can lose different numbers of electrons to form stable ions or compounds: it has several oxidation states.</p>
      <p>All of them show +2, from losing the two 4s electrons (except scandium, which is always +3). From scandium to manganese, the highest oxidation state equals the total number of 4s and 3d electrons: Sc +3, Ti +4, V +5, Cr +6, Mn +7. After manganese the rising nuclear charge holds the 3d electrons more tightly, and the highest common state drops.</p>
      <p>High oxidation states usually appear in oxides and oxyanions, where the metal is bonded to oxygen: Mn is +7 in MnO<sub>4</sub><sup>−</sup> and Cr is +6 in Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Example.</b> In KMnO<sub>4</sub>: K is +1 and each O is −2, so</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: 'Oxidation states, Sc to Zn',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'Complex ions', sub: 'ligands and coordination bonds',
    body: `
      <p class="lede">A <b>complex ion</b> is a central metal ion bonded to surrounding molecules or ions called <b>ligands</b>. Each ligand has a lone pair, which it donates into an empty orbital of the metal ion, forming a <b>coordination bond</b> (a dative covalent bond).</p>
      <p>Ligands are Lewis bases and the metal ion is a Lewis acid. Common ligands: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p>The <b>coordination number</b> is the number of coordination bonds to the metal ion. It sets the shape: 6 is octahedral, as in [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 is tetrahedral or square planar, as in [CuCl<sub>4</sub>]<sup>2−</sup>; 2 is linear, as in [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>The charge on a complex is the metal ion’s charge plus the ligands’ charges. <b>Example.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>So it contains iron(III). In [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), so copper is +${M.oxOf(M.CPLX[1])}, as in [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, where the water ligands are neutral.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: 'Ligands in, ligands out',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'Splitting the d orbitals', sub: 'ligands make two energy levels',
    body: `
      <p class="lede">In a free ion the five d orbitals have the same energy. In a complex, the ligands’ electron pairs repel the d electrons, and they repel some orbitals more than others, so the d orbitals <b>split</b> into two levels.</p>
      <p>In an octahedral complex, two orbitals point straight at the ligands and rise in energy; three point between them and fall. The gap between the levels is the splitting energy, Δ<sub>o</sub>.</p>
      <p>If the lower level has an electron and the upper level has room, an electron can be promoted by absorbing a photon whose energy matches the gap: <i>E</i> = <i>hc</i>/λ. The figure shows Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Example.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorbs most strongly at about ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>An ion with no d electrons (Sc<sup>3+</sup>, d<sup>0</sup>) or a full d sublevel (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) cannot make this transition, so its compounds are colorless or white.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: 'Five orbitals become two levels',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'The color of complexes', sub: 'what is absorbed, and what is seen',
    body: `
      <p class="lede">A complex absorbs light of the wavelength whose energy matches Δ<sub>o</sub>. The color we see is the light that is left: the <b>complementary color</b> of the one absorbed, opposite it on the color wheel.</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorbs near ${f(H2O.nm)} nm, in the yellow, so its solution looks violet. [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> absorbs near ${f(NH3.nm)} nm, in the blue, so it looks orange-yellow. [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> absorbs in the orange and red, which is why copper(II) solutions are blue.</p>
      <p>The pairs on the wheel: red and green, orange and blue, yellow and violet. A larger splitting means a higher-energy photon, a shorter wavelength absorbed, and a seen color further toward the red-orange-yellow side.</p>
      <p>Only light in the visible range, about 400 to 700 nm, matters for color. When the splitting is so large that the absorption moves into the ultraviolet, as for [Cr(CN)<sub>6</sub>]<sup>3−</sup> at about ${f(M.CR[3].nm)} nm, only the edge of the violet is absorbed and the compound looks pale yellow.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: 'Absorbed and seen',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'The spectrochemical series', sub: 'what sets the size of the split',
    body: `
      <p class="lede">The splitting energy, and so the color, depends on three things: the metal, its oxidation state, and the ligands.</p>
      <ul><li><b>The metal:</b> different nuclear charges and d-orbital sizes give different splittings.</li>
      <li><b>The oxidation state:</b> a higher charge pulls the ligands closer, so they repel the d electrons more and the splitting is larger. Fe<sup>3+</sup> complexes split more than Fe<sup>2+</sup> ones with the same ligands.</li>
      <li><b>The ligands:</b> ligands with a higher charge density, or that can interact more strongly with the d orbitals, split them more.</li></ul>
      <p>The <b>spectrochemical series</b> ranks ligands from weak-field (small Δ) to strong-field (large Δ):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>The figure gives Cr<sup>3+</sup> six of each ligand in turn, along the series: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. Δ<sub>o</sub> grows from ${f(M.kJ(M.CR[0].nm))} to ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, and the absorbed wavelength shortens from about ${f(M.CR[0].nm)} nm to ${f(M.CR[3].nm)} nm.</p>
      <p>Swapping ligands changes the color: adding ammonia to blue [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> gives deep blue-violet [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>, because NH<sub>3</sub> splits the d orbitals more than H<sub>2</sub>O.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: 'Ligand by ligand',
  },
  {
    kicker: 'Structure 3.1 · IB Chemistry HL', title: 'Magnetism', sub: 'unpaired electrons',
    body: `
      <p class="lede">Each electron behaves as a tiny magnet. In a pair, the two spins are opposite and cancel. An atom or ion with <b>unpaired</b> electrons has a net magnetic moment.</p>
      <p>A <b>paramagnetic</b> substance has unpaired electrons and is drawn into a magnetic field; the more unpaired electrons, the stronger the pull. A <b>diamagnetic</b> substance has all its electrons paired and is weakly pushed out of a field.</p>
      <p>To count unpaired d electrons, fill the five d orbitals singly first, then pair (Hund’s rule, for the high-spin complexes here). Mn<sup>2+</sup> (d<sup>5</sup>) has 5 unpaired electrons, the most possible; Fe<sup>2+</sup> (d<sup>6</sup>) has 4; Cu<sup>2+</sup> (d<sup>9</sup>) has 1. Sc<sup>3+</sup> (d<sup>0</sup>) and Zn<sup>2+</sup> (d<sup>10</sup>) have none and are diamagnetic.</p>
      <p>Iron, cobalt and nickel are <b>ferromagnetic</b>: the unpaired electrons of neighboring atoms line up together in regions called domains, so the metals can be permanently magnetized. Ferromagnetism belongs to the solid; paramagnetism to the separate atoms or ions.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: 'Pulled in by unpaired electrons',
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: 'First ionization energies of the period 3 elements, from the data booklet.', facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: 'The two falls: a 3p electron is higher in energy than 3s (Mg → Al); a paired 3p electron is repelled by its partner (P → S).', facts: () => [['Mg → Al', `−${M.DIPS.Al} kJ/mol`], ['P → S', `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: 'The element the marker is on now.', facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ['first IE', `${p.ie} kJ/mol`], ['outer electrons', `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: 'The 3s and 3p orbitals of the element now. The red electron is the one its first ionization removes.', facts: () => [['3s', 'one orbital'], ['3p', 'three orbitals, filled singly first']] },
  tiles: { text: 'The first row of the d-block, scandium to zinc.', facts: () => [['Z', '21 to 30']] },
  dMarker: { text: 'The element the marker is on now.', facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: 'The atom’s 4s and 3d orbitals. In chromium and copper one 4s electron (red) has moved into 3d.', facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: 'Zinc: 3d¹⁰ in the atom and in Zn²⁺. No incomplete d sublevel, so it is not a transition element.', facts: () => [['Zn²⁺', '[Ar] 3d¹⁰'], ['compounds', 'white']] },
  oxStates: { text: 'The common positive oxidation states of each element.', facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: 'The highest common state: up by one each step to manganese’s +7, which uses all seven 4s and 3d electrons, then down.', facts: () => [['Mn', '+7 in MnO₄⁻']] },
  oxMarker: { text: 'The element now, its states in red.', facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: 'The central metal ion. It accepts electron pairs into empty orbitals: a Lewis acid.', facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: 'Coordination (dative) bonds: both electrons of each bond come from the ligand’s lone pair.', facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['bonds now', String(C.n)]]; } },
  lig_oct: { text: 'Six water ligands, octahedral: [Cu(H₂O)₆]²⁺.', facts: () => [['coordination number', '6'], ['charge', '2+ (water is neutral)']] },
  lig_tet: { text: 'Four chloride ligands, tetrahedral: [CuCl₄]²⁻.', facts: () => [['coordination number', '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: 'Two ammonia ligands, linear: [Ag(NH₃)₂]⁺.', facts: () => [['coordination number', '2'], ['charge', '1+']] },
  freeIon: { text: 'In a free ion, the five d orbitals have the same energy.', facts: () => [] },
  levels: { text: 'In an octahedral complex: three lower orbitals (t₂g) and two higher (e_g).', facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: 'The splitting energy Δo, set by the ligand.', facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['Δo', `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: 'Cr³⁺ has three d electrons, one in each t₂g orbital. Absorbing a photon promotes one to e_g.', facts: () => [['Cr³⁺', '[Ar] 3d³']] },
  photon: { text: 'The light absorbed: photons whose energy equals Δo.', facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: 'The color wheel: the color seen is opposite the color absorbed.', facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: 'The solution shows the complementary color of the light absorbed.', facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: 'A strong magnet. A paramagnetic sample is pulled toward the field between its poles.', facts: () => [] },
  sample: { text: 'A sample of a compound of the ion, hung on a thread: the more unpaired electrons, the stronger the pull.', facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: 'The five 3d orbitals of the ion, filled singly before any pairing.', facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['d electrons', String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
