// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Relativistic energy', sub: 'momentum, E = mc² and particle reactions',
    body: `
      <p class="lede">If space and time change between frames, momentum and energy must change too, or conservation of momentum would hold in one frame and fail in another. The fix is small at everyday speeds and enormous near <i>c</i>.</p>
      <p>Its centerpiece is the figure: a right triangle. One leg is a particle’s rest energy <i>mc</i><sup>2</sup>, which never changes. The other is its momentum times <i>c</i>, which grows as it speeds up. The hypotenuse is its total energy <i>E</i>. A photon, with no mass, is the triangle squashed flat: <i>E</i> = <i>pc</i>.</p>
      <p>From this come the energy locked in mass, the mass missing from bound systems such as nuclei, and the bookkeeping of every particle decay and collision.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: 'E² = (pc)² + (mc²)²',
  },
  {
    kicker: '3.1', title: 'Relativistic momentum', sub: 'p = γmv',
    body: `
      <p class="lede">Newton’s momentum <i>mv</i> is not conserved in collisions viewed from different frames, once the Lorentz transformation of velocities is used. The quantity that is conserved in every frame is</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Here <i>m</i> is the particle’s mass, the same in every frame. At low speed γ ≈ 1 and this is Newton’s <i>mv</i>. Near <i>c</i>, momentum grows without limit while the speed stays below <i>c</i>.</p>
      <p><b>Example.</b> An electron at ${M.EX1.beta}<i>c</i> has γ = ${f(M.EX1_RATIO, 2)}, so its momentum is ${f(M.EX1_RATIO, 2)} times Newton’s value:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>Newton’s second law survives as <i>F</i> = <i>dp</i>/<i>dt</i>. A steady force makes <i>p</i> grow steadily, but each extra unit of momentum buys less speed. In the right-hand graph a constant force acts from rest: Newton’s speed passes <i>c</i>; the real one approaches it and never arrives. That is why no particle with mass can be pushed to the speed of light.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: 'Momentum without limit, speed below c',
  },
  {
    kicker: '3.2', title: 'Energy and mass', sub: 'E = γmc², and the rest energy mc²',
    body: `
      <p class="lede">The work done accelerating a particle from rest, using <i>F</i> = <i>dp</i>/<i>dt</i> with <i>p</i> = γ<i>mv</i>, is its kinetic energy:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>This invites splitting it as <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: a <b>total energy</b> <i>E</i> = γ<i>mc</i><sup>2</sup> minus a <b>rest energy</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> that a particle has even at rest. At low speed (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, Newton’s value. Near <i>c</i> it grows without limit.</p>
      <p><b>Example.</b> An electron (<i>mc</i><sup>2</sup> = ${MV.e} MeV) is accelerated from rest through ${f(M.EX2.K, 2)} MV, gaining <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Its total energy is ${f(M.EX2_E, 3)} MeV. Newton’s ½<i>mv</i><sup>2</sup> = <i>K</i> would give <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, faster than light.</p>
      <p>The rest energy is large: one gram of anything has <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, the energy of about ${f(M.GRAM_TNT / 1000, 0)} thousand tonnes of TNT. Particle physicists measure masses in MeV/<i>c</i><sup>2</sup>: the electron is ${MV.e} MeV/<i>c</i><sup>2</sup>, the proton ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: 'Kinetic energy without limit as v → c',
  },
  {
    kicker: '3.3', title: 'Energy and momentum together', sub: 'E² = (pc)² + (mc²)²',
    body: `
      <p class="lede">Eliminating <i>v</i> between <i>E</i> = γ<i>mc</i><sup>2</sup> and <i>p</i> = γ<i>mv</i> gives the relation physicists use most:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>It is the right triangle in the figure. Its value is that it needs no speed: momenta are measured from the curvature of tracks in a magnetic field, and energies in calorimeters. Momentum is quoted in MeV/<i>c</i>, so <i>pc</i> is in MeV.</p>
      <p><b>Example.</b> A proton has momentum ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>For a particle with no mass, such as the photon, <i>E</i> = <i>pc</i>, and <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: it must move at <i>c</i>. When <i>pc</i> ≫ <i>mc</i><sup>2</sup>, any particle has <i>E</i> ≈ <i>pc</i> and moves at nearly <i>c</i>: it is <b>ultra-relativistic</b>.</p>
      <p>The rest energy is the same in every frame; <i>E</i> and <i>p</i> change, but <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> doesn’t, just as the interval doesn’t.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: 'The energy–momentum triangle',
  },
  {
    kicker: '3.4', title: 'Mass and binding energy', sub: 'a bound system weighs less than its parts',
    body: `
      <p class="lede">Energy has mass: a system’s mass is its total energy in its own rest frame, divided by <i>c</i><sup>2</sup>. When parts bind together and give off energy, the bound system has less mass than the parts had apart. The difference, times <i>c</i><sup>2</sup>, is the <b>binding energy</b>: what it takes to pull the system apart again.</p>
      <p><b>Example.</b> A proton and a neutron capture each other to form a deuteron, the nucleus of heavy hydrogen, and give off a gamma ray. In MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>That is ${f(M.D_FRAC * 100, 2)}% of the mass, and the gamma ray carries it away. Shining a gamma ray of at least ${f(M.D_B, 2)} MeV on a deuteron can split it again.</p>
      <p>The same is true of an atom, but it is far too small to notice: hydrogen’s 13.6 eV binding is ${sci(M.H_FRAC)} of its mass. A nucleus’s binding is about a million times larger per particle, which is why nuclear reactions release millions of times more energy than chemical ones (chapter 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: 'The deuteron is lighter than its parts',
  },
  {
    kicker: '3.5', title: 'Particle decays', sub: 'energy and momentum both conserved',
    body: `
      <p class="lede">In a decay or a collision, total energy (rest energy included) and total momentum are both conserved. Mass is not: rest energy can become kinetic energy and back.</p>
      <p><b>Example.</b> A positive pion at rest (${MV.pi} MeV/<i>c</i><sup>2</sup>) decays into a muon (${MV.mu} MeV/<i>c</i><sup>2</sup>) and a neutrino (taken as massless). The pion had no momentum, so the two leave with equal and opposite momenta <i>p</i>. Energy conservation:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>The muon’s energy is √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, so its kinetic energy is only ${f(M.PI_KMU, 2)} MeV and it moves at <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. The neutrino carries ${M.PI_ENU.toFixed(1)} MeV at nearly <i>c</i>. The ${f(M.PI_Q, 1)} MeV of rest energy lost is shared, but very unequally: equal momenta mean the light particle takes most of the energy.</p>
      <p>A decay at rest is possible only if the parent’s rest energy is at least the products’ total rest energy. The same bookkeeping sets the <b>threshold</b> energy accelerators need to create new particles.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: 'Equal momenta, unequal energies',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: 'The rest energy mc²: the energy a particle has in its own rest frame. Every observer agrees on it.', facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: 'Momentum times c. It grows without limit as the speed approaches c.', facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: 'The total energy E, the hypotenuse. The faint part beyond the length of mc² is the kinetic energy.', facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ['γ = E/mc²', e.toFixed(3)]]; } },
  photon: { text: 'A photon has no rest energy: its triangle has no vertical leg, and E = pc exactly.', facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: 'p = γmv against v. It equals Newton’s mv at low speed and rises without limit toward c.', facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: 'Newton’s momentum mv. It would reach mc at v = c and keep going.', facts: () => [] },
  push: { text: 'Speed under a constant force from rest: v/c = (Ft/mc)/√(1 + (Ft/mc)²). Newton’s straight line passes c at Ft = mc.', facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: 'K = (γ − 1)mc² against v. It matches ½mv² at low speed and rises without limit near c.', facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: 'Newton’s ½mv². At v = c it would be only ½mc².', facts: () => [] },
  ebar: { text: 'The total energy γmc² as a bar: the rest energy (grey) and the kinetic energy (red) on top.', facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: 'A proton (grey) and a neutron (white). Apart and at rest, their masses simply add.', facts: () => [['mp + mn', `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: 'The gamma ray released when they bind. It carries off the binding energy, and with it the missing mass.', facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: 'Mass before and after, from 1874.5 MeV/c² up. The red slice is the mass that left as the gamma ray.', facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ['binding energy', `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: 'A positive pion at rest, about to decay. It has energy but no momentum.', facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: 'The muon. Heavy, so its momentum buys little speed: most of its energy is rest energy.', facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: 'The neutrino, nearly massless: the same momentum as the muon, E = pc, at nearly c.', facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
