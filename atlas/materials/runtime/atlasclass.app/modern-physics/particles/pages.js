// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Particles and the cosmos', sub: 'the smallest things, and the largest',
    body: `
      <p class="lede">By the 1930s matter looked simple: protons, neutrons, electrons, photons. Then cosmic rays and accelerators turned up hundreds of new particles. The order behind them, worked out between 1960 and 1975, is the <b>Standard Model</b>: twelve matter particles, four kinds of force carrier, and the Higgs boson.</p>
      <p>The figure lays it out as a chart. Quarks (top) bind into protons and neutrons; leptons (below) include the electron and the neutrinos; the force carriers (right) do the pushing and pulling. Each column is a <b>generation</b>, heavier copies of the first. Everything around you is made from the first column.</p>
      <p>The chapter ends at the other extreme: gravity, which the Standard Model leaves out and Einstein’s general relativity describes, and the expanding universe it governs.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: 'The Standard Model',
  },
  {
    kicker: '7.1', title: 'The Standard Model', sub: 'quarks, leptons and force carriers',
    body: `
      <p class="lede">Matter is made of two families of particles. <b>Quarks</b> come in six flavors, with charges +2/3 <i>e</i> (up, charm, top) or −1/3 <i>e</i> (down, strange, bottom). They are never seen alone: they are held together in threes (protons, neutrons) or as quark and antiquark (pions). <b>Leptons</b> are the electron, the heavier muon and tau, and three nearly massless neutrinos. Every particle has an antiparticle.</p>
      <p>Forces act by exchanging <b>bosons</b>: photons for electromagnetism, gluons for the strong force that binds quarks, and the W and Z for the weak force behind beta decay. The <b>Higgs boson</b>, found at CERN in 2012, is the sign of the field that gives the W, Z, quarks and charged leptons their masses.</p>
      <p><b>Example.</b> A proton is uud: charge 2/3 + 2/3 − 1/3 = +1. A neutron is udd: 2/3 − 1/3 − 1/3 = 0. The three quarks’ masses add to only about ${f(M.P_QUARKS, 0)} MeV, ${f(M.P_FRAC * 100, 0)}% of the proton’s 938 MeV. The rest is the energy of the gluon field and the quarks’ motion: most of your mass is <i>E</i>/<i>c</i><sup>2</sup> of energy bound up inside protons and neutrons.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: 'A proton is uud',
  },
  {
    kicker: '7.2', title: 'Conservation laws', sub: 'what every reaction must balance',
    body: `
      <p class="lede">Which reactions happen is set largely by what they must conserve. Besides energy, momentum and electric charge, these hold in every reaction ever observed:</p>
      <p><b>Baryon number</b>: +1 for each proton, neutron and other three-quark particle, −1 for each antibaryon. <b>Lepton number</b>: +1 for each lepton, −1 for each antilepton (and in practice counted separately for electron, muon and tau types, except as neutrinos oscillate).</p>
      <p><b>Example.</b> A free neutron lives about ${M.N_LIFE} s, then decays:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Charge: 0 → +1 − 1 + 0. Baryon number: 1 → 1. Lepton number: 0 → 0 + 1 − 1, which is why the neutrino must be an <i>anti</i>neutrino.</p>
      <p>A proton could release energy by becoming a positron and a pion, conserving charge and energy. It would break baryon number, and it has never been seen: water tanks watched for years show protons last more than ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> years.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: 'A neutron decays, and every count balances',
  },
  {
    kicker: '7.3', title: 'The weak force', sub: 'how a quark changes flavor',
    body: `
      <p class="lede">Beta decay is the weak force at work. Inside a neutron, one down quark turns into an up quark by emitting a W<sup>−</sup> boson, which at once becomes an electron and an antineutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>The neutron (udd) has become a proton (uud). Only the weak force can change a quark’s flavor.</p>
      <p>Why “weak”? The W is massive, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, about 86 proton masses. A force carried by a particle of mass <i>m</i> reaches only about ħ/<i>mc</i>, since borrowing the energy <i>mc</i><sup>2</sup> is allowed only briefly. For the W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>a thousandth of a proton’s width. The two particles must nearly touch, which makes weak processes rare and slow: hence the neutron’s 15 minutes. Yukawa used the same reasoning in 1935 to predict the pion from the nuclear force’s range of about 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, the pion’s mass.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: 'A down quark becomes an up quark',
  },
  {
    kicker: '7.4', title: 'Gravity and time', sub: 'general relativity, measured',
    body: `
      <p class="lede">Einstein’s <b>equivalence principle</b>: in a small closed room you cannot tell whether you are at rest in gravity or accelerating in empty space. So whatever an accelerating rocket does to light, gravity must do too. Light must bend near a mass (1.75 arcseconds at the Sun’s edge, seen in the 1919 eclipse), and clocks lower in gravity must run slower.</p>
      <p>Near Earth’s surface, a clock a height <i>h</i> higher runs fast by</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Example.</b> In 1959 Pound and Rebka sent gamma rays up the ${M.PR.h} m Harvard tower: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. They measured it, to within 10%.</p>
      <p>GPS needs both relativities every day. The satellites’ clocks, 20,200 km up, run fast by ${f(M.GPS_GR, 1)} μs a day because gravity is weaker there, and slow by ${f(-M.GPS_SR, 1)} μs because they move at ${f(M.GPS_V / 1000, 2)} km/s (chapter 1). Net: +${f(M.GPS_NET, 1)} μs a day. Uncorrected, that would put positions off by about ${f(M.GPS_KM, 0)} km more each day; the clocks are built to tick slow to compensate.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: 'Higher clocks run faster',
  },
  {
    kicker: '7.5', title: 'The expanding universe', sub: 'Hubble’s law and the cosmic background',
    body: `
      <p class="lede">In 1929 Edwin Hubble found that distant galaxies are all moving away, faster the farther they are:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsec = 3.26 million light-years.) Space itself is expanding: every distance grows by the same factor, so every galaxy sees the others recede, and there is no center.</p>
      <p><b>Example.</b> A galaxy ${M.EX5.d} Mpc away recedes at (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, a redshift <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Run the expansion back at this rate and everything was together 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} billion years ago, close to the measured age of 13.8 billion years: the <b>Big Bang</b>.</p>
      <p>The hot early universe left a glow. About 380,000 years after the Big Bang, at about 3000 K, it became transparent, and that light has been stretched about ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} times since. It arrives today as the <b>cosmic microwave background</b>, a near-perfect blackbody at ${M.CMB_T} K peaking at ${f(M.CMB_PEAK, 2)} mm (chapter 4’s Wien law), discovered in 1965.</p>
      <p>What the expansion reveals is humbling: ordinary matter is about 5% of the universe’s energy; dark matter about 27%; and about 68% is “dark energy”, which is speeding the expansion up. What they are is still unknown.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: 'Twice as far, twice as fast',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: 'The six quarks: up and down (first generation), charm and strange, top and bottom.', facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: 'The six leptons: electron, muon, tau and their neutrinos.', facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: 'The force carriers and the Higgs boson.', facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: 'A proton: two up quarks and a down, swapping gluons (red). Quarks are never found alone.', facts: () => [['charge', '+1'], ['quark masses', `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', '938.3 MeV']] },
  neutron: { text: 'A free neutron. Inside a stable nucleus it can live forever; alone, it decays.', facts: () => [['mean life', `${M.N_LIFE} s`]] },
  products: { text: 'The proton, electron and antineutrino the neutron becomes.', facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: 'Charge, baryon number and lepton number, before and after: all balance.', facts: () => [] },
  forbidden: { text: 'Proton decay to a positron and a pion: allowed by charge and energy, forbidden by baryon number, never observed.', facts: () => [['proton lifetime', `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ y`]] },
  hadron: { text: 'The three quarks of the neutron. One down quark (lit when it changes) becomes an up quark.', facts: s => [['now', M.wkU(s.c) > M.WK.hit ? 'uud: proton' : 'udd: neutron']] },
  diagram: { text: 'A Feynman diagram of the decay. Time runs up; each vertex conserves charge.', facts: () => [] },
  wboson: { text: 'The W⁻ boson, carrying charge −1 from the quark to the electron and antineutrino.', facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: 'Gamma rays sent up the tower arrive with lower frequency, by gh/c². The stretch is drawn 10¹⁴ times larger.', facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: 'Earth, to scale with the GPS orbit.', facts: () => [['radius', '6371 km']] },
  orbit: { text: 'A GPS satellite’s orbit, 26,560 km from Earth’s center.', facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: 'How much a GPS clock gains over a ground clock each day.', facts: () => [['gravity (GR)', `+${M.GPS_GR.toFixed(1)} μs`], ['speed (SR)', `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: 'Galaxies, all spreading apart as space expands. Every one sees the same pattern.', facts: s => [['scale factor', M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: 'Velocities away from us, each proportional to distance.', facts: () => [] },
  hubble: { text: 'Hubble’s law: recession velocity against distance, a straight line of slope H₀.', facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ['at 100 Mpc', `${M.EX5_V} km/s`]] },
};
