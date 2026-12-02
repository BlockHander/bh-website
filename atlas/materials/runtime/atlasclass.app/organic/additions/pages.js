// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Alkenes and alkynes', sub: 'adding across the π bond',
    body: `
      <p class="lede">A C=C double bond is a σ bond plus a π bond, and the π electrons sit above and below the plane, exposed. Electrophiles, things that want electrons, attack them. The π bond breaks and two new σ bonds form: an <b>addition</b>.</p>
      <p>The figure shows HBr adding to propene. The H goes to one carbon, the Br to the other, and which goes where is not a coin toss.</p>
      <p>This chapter covers how stable alkenes are, adding HX and water (and why the H goes where it does), adding halogens, additions from one face, cleaving the double bond, and the triple bonds of alkynes.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: 'HBr adds to propene',
  },
  {
    kicker: '6.1', title: 'Alkene stability', sub: 'heats of hydrogenation',
    body: `
      <p class="lede">Adding H<sub>2</sub> across a C=C releases heat. Every alkene that hydrogenates to the same alkane ends at the same energy, so the heat released compares how stable the alkenes were: <b>less heat, more stable</b>.</p>
      <p>The bars, in kJ/mol: ethylene ${dH('ethene')}, propene ${dH('propene')}, cis-but-2-ene ${dH('cisbutene')}, trans-but-2-ene ${dH('transbutene')}, a trisubstituted alkene ${dH('trisub')}, a tetrasubstituted one ${dH('tetrasub')}.</p>
      <p><b>More alkyl groups on the C=C, more stable.</b> Alkyl groups donate electron density to the sp² carbons (hyperconjugation), and an sp²–sp³ bond is stronger than an sp³–sp³ one.</p>
      <p><b>Trans beats cis</b> by about ${M.cisTrans()} kJ/mol for but-2-ene: in the cis isomer the two methyls crowd each other on the same side.</p>
      <p>Counting alkyl groups on the double bond, the order is</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: 'Heats of hydrogenation',
  },
  {
    kicker: '6.2', title: 'Adding HX', sub: 'Markovnikov’s rule',
    body: `
      <p class="lede">HBr, HCl and HI add in two steps. The π electrons take the H<sup>+</sup>, leaving a carbocation; the halide then bonds to it.</p>
      <p><b>Markovnikov’s rule.</b> The H goes to the alkene carbon that already has more H’s, so the halogen ends up on the more substituted carbon. Propene gives 2-bromopropane, not 1-bromopropane.</p>
      <p><b>Why.</b> Adding H to the CH<sub>2</sub> end leaves a <b>secondary</b> carbocation; adding it to the middle carbon would leave a <b>primary</b> one. The secondary cation is more stable, and by the Hammond postulate the step that makes it has the lower barrier (energy profile: ink, against blue).</p>
      <p>The modern statement: the electrophile adds so as to form the more stable carbocation.</p>
      <p><b>Rearrangements</b> happen here as in SN1: if a hydride or methyl shift turns the first cation into a more stable one, part of the product comes from the shifted cation.</p>
      <p><b>The exception.</b> HBr with peroxides adds the other way (anti-Markovnikov) by a radical chain, because there the Br atom adds first.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: 'Markovnikov addition of HBr',
  },
  {
    kicker: '6.3', title: 'Adding water', sub: 'three routes to an alcohol',
    body: `
      <p class="lede">An alkene plus water makes an alcohol, by three standard routes that differ in where the OH ends up and whether the carbon skeleton can rearrange.</p>
      <ul>
        <li><b>Acid-catalyzed hydration</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): through a carbocation, so Markovnikov, and rearrangements can happen.</li>
        <li><b>Oxymercuration–demercuration</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, then NaBH<sub>4</sub>): a bridged mercurinium ion instead of a free carbocation. Markovnikov, without rearrangement.</li>
        <li><b>Hydroboration–oxidation</b> (BH<sub>3</sub>, then H<sub>2</sub>O<sub>2</sub>, NaOH): B and H add together, from one face (<b>syn</b>), the B to the less hindered carbon. Oxidation puts OH where the B was, with the same geometry: <b>non-Markovnikov</b>.</li>
      </ul>
      <p>From propene, the first two give propan-2-ol and hydroboration gives propan-1-ol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: 'Markovnikov or not',
  },
  {
    kicker: '6.4', title: 'Adding halogens', sub: 'a bromonium ion, and anti addition',
    body: `
      <p class="lede">Br<sub>2</sub> and Cl<sub>2</sub> add across a C=C to give 1,2-dihalides. As Br<sub>2</sub> approaches, the π electrons push into it, one Br bonds and the other leaves as Br<sup>−</sup>.</p>
      <p>The bromine that bonds bridges both carbons: a three-membered <b>bromonium ion</b>, not an open carbocation. It covers one face of the former double bond.</p>
      <p>Bromide then attacks a carbon from the <b>other face</b>, as in SN2, opening the ring. The two Br’s end up on opposite faces: <b>anti addition</b>. Cyclohexene gives only trans-1,2-dibromocyclohexane.</p>
      <p><b>In water</b> the solvent, present in vast excess, opens the bromonium ion instead of bromide: a <b>halohydrin</b>, Br and OH anti, with the OH on the more substituted carbon (that carbon carries more of the positive charge).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: 'Anti addition of Br₂',
  },
  {
    kicker: '6.5', title: 'Syn additions and cleavage', sub: 'hydrogenation, epoxides, diols, ozonolysis',
    body: `
      <p class="lede">Some reagents deliver both new groups from the same face: <b>syn addition</b>.</p>
      <ul>
        <li><b>Hydrogenation</b> (H<sub>2</sub> with Pd, Pt or Ni). The metal splits H<sub>2</sub> into H atoms on its surface; the alkene lies flat on it and takes both from below.</li>
        <li><b>Epoxidation</b> (a peroxyacid such as mCPBA): one O added across the C=C, a three-membered ring. Opening an epoxide with water and acid gives an anti diol.</li>
        <li><b>Dihydroxylation</b> (OsO<sub>4</sub>, then NaHSO<sub>3</sub>): two OH’s, syn, through a cyclic osmate.</li>
      </ul>
      <p><b>Ozonolysis</b> cuts the double bond entirely. O<sub>3</sub>, then a mild reductant (Zn or (CH<sub>3</sub>)<sub>2</sub>S), turns each alkene carbon into a C=O: 2-methylbut-2-ene gives acetone and acetaldehyde. Reading the carbonyl pieces back tells you where the double bond was.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: 'Hydrogenation on a metal surface',
  },
  {
    kicker: '6.6', title: 'Alkynes', sub: 'two π bonds, and an acidic H',
    body: `
      <p class="lede">A C≡C triple bond is one σ and two π bonds, with both carbons sp and linear. Alkynes add most of what alkenes add, often twice.</p>
      <p><b>Reduction, stopping halfway.</b> H<sub>2</sub> on <b>Lindlar’s catalyst</b> (Pd poisoned with lead and quinoline) adds one H<sub>2</sub>, syn: the <b>cis</b> alkene. <b>Sodium in liquid ammonia</b> adds an electron, a proton, an electron, a proton; the intermediate settles with its groups apart: the <b>trans</b> alkene. Ordinary Pd and H<sub>2</sub> go all the way to the alkane.</p>
      <p><b>Hydration</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) gives an enol, which becomes a ketone; a terminal alkyne gives a methyl ketone.</p>
      <p><b>Terminal alkynes are acids.</b> A ≡C–H has pKa about ${M.ALKYNE.pKa.ethyne}, against ${M.ALKYNE.pKa.ethene} for an alkene C–H: the sp orbital holding the pair is half s, close to the nucleus. NaNH<sub>2</sub> (ammonia’s pKa is ${M.ALKYNE.pKa.ammonia}) removes it, and the acetylide anion is a nucleophile that makes new C–C bonds with primary alkyl halides by SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: 'Alkyne to cis or trans alkene',
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: 'Heat released when H₂ adds to each alkene. All end as alkanes, so less heat means the alkene started lower: more stable.', facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: 'The alkene shown above, and its heat of hydrogenation.', facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, with this many alkyl groups on the double bond (carbons in red): ${h.subs}.`, facts: () => [['heat of hydrogenation', `${h.dH} kJ/mol`]] }])),
  hbr: { text: 'Propene and HBr. The H (red) adds to the CH₂ end; the Br (blue) ends on the middle carbon.', facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: 'The secondary carbocation and its empty p orbital. Two alkyl groups stabilize it.', facts: () => [['type', 'secondary (2°)']] },
  arrows: { text: 'First arrow: the π pair takes the proton from HBr. Second: bromide’s pair bonds to the cation.', facts: () => [['steps', '2']] },
  paths: { text: 'Energy of the two possible paths: through the secondary cation (ink) or the primary one (blue). The lower path wins.', facts: () => [['faster path', 'via the 2° cation']] },
  alkene: { text: 'Propene: the double bond (blue) where water adds.', facts: () => [] },
  markov: { text: 'Propan-2-ol: OH on the more substituted carbon. From acid-catalyzed hydration or oxymercuration.', facts: () => [['rule', 'Markovnikov']] },
  boron: { text: 'Propan-1-ol: OH on the end carbon. From hydroboration–oxidation.', facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: 'Which route makes which alcohol. The arrow shows the route named above.', facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: 'Ethylene and Br₂. The first Br (red) bridges both carbons; the second leaves as bromide (blue) and returns from below.', facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: 'Bromide attacks a carbon from the face opposite the bridging Br, opening the ring.', facts: () => [['addition', 'anti']] },
  metal: { text: 'The catalyst’s surface, holding H atoms split from H₂.', facts: () => [['metals', 'Pd, Pt, Ni']] },
  ethane: { text: 'Ethylene lands flat, takes two H’s (red) from the metal side, and leaves as ethane.', facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: 'But-2-yne. The two sp carbons (red) and their neighbors lie on a line.', facts: () => [['bonds', '1 σ + 2 π']] },
  lindlar: { text: 'cis-But-2-ene, from H₂ on Lindlar’s catalyst: both H’s added from one face.', facts: () => [['E/Z', 'Z']] },
  dissolving: { text: 'trans-But-2-ene, from sodium in liquid ammonia.', facts: () => [['E/Z', 'E']] },
  reduce: { text: 'Two reductions of the same alkyne, to the cis and to the trans alkene.', facts: () => [] },
};
