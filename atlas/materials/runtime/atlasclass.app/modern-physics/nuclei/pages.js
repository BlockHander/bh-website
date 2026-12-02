// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Nuclei', sub: 'size, binding, decay, fission and fusion',
    body: `
      <p class="lede">A nucleus is protons and neutrons, together called <b>nucleons</b>, held by the strong nuclear force against the electric repulsion of the protons. A nucleus is written <sup>A</sup>X: <i>Z</i> protons, <i>N</i> neutrons, and mass number <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>The figure shows the one graph that organizes the chapter: the binding energy per nucleon against <i>A</i>. It climbs steeply through the light nuclei, peaks near iron and nickel at about 8.8 MeV, and sags slowly toward uranium. Nuclei move uphill on it when they can. Light ones release energy by fusing, heavy ones by splitting.</p>
      <p>Along the way: how big nuclei are, why some fall apart, the law of radioactive decay, and the numbers behind nuclear power and the stars.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: 'Binding energy per nucleon',
  },
  {
    kicker: '6.1', title: 'Size and density', sub: 'R = 1.2 fm A^(1/3)',
    body: `
      <p class="lede">Scattering experiments like Rutherford’s, done with faster particles, measure nuclear sizes. Every nucleus fits one rule:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>with 1 fm = 10<sup>−15</sup> m. The volume ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: each nucleon takes up the same space, as balls packed in a bag would. Nuclear matter is a nearly incompressible liquid.</p>
      <p><b>Example.</b> Iron-56 has <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; uranium-238, ${f(M.radius(238), 2)} fm. Every nucleus has the same density:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>A teaspoon of it would weigh about a billion tonnes. Neutron stars are made of it.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: 'Four nuclei to scale',
  },
  {
    kicker: '6.2', title: 'Binding energy', sub: 'the curve that sets nuclear energy',
    body: `
      <p class="lede">A nucleus weighs less than its separate protons and neutrons (chapter 3). The difference is the binding energy. Using atomic masses, so the electrons cancel,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Example.</b> Helium-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, so <i>B</i> = ${f(M.HE_B, 1)} MeV, or ${f(M.HE_B / 4, 2)} MeV per nucleon: unusually tight for so light a nucleus.</p>
      <p>Per nucleon, <i>B</i>/<i>A</i> rises fast through the light nuclei, where each added nucleon has more neighbors to bind to, and peaks at nickel-62 (${f(M.NI_BA, 3)} MeV) and iron-56 (${f(M.FE_BA, 3)} MeV). Beyond, the protons’ repulsion, which reaches across the whole nucleus while the strong force grips only near neighbors, slowly wins: uranium-238 is down to ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>The curve is close to Weizsäcker’s formula, which treats a nucleus as a charged drop: a volume term, minus a surface term, minus the Coulomb repulsion, minus a penalty for unequal numbers of protons and neutrons.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: 'The peak near iron',
  },
  {
    kicker: '6.3', title: 'Radioactive decay', sub: 'N = N₀e^(−λt)',
    body: `
      <p class="lede">An unstable nucleus decays at a random moment. It does not age: its chance of decaying in the next second is a fixed λ, the <b>decay constant</b>. So a sample shrinks exponentially, and halves every <b>half-life</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p>The <b>activity</b>, decays per second, is <i>A</i> = λ<i>N</i>, measured in becquerels (1 Bq = 1 decay/s). It falls with the same half-life.</p>
      <p><b>Example.</b> One gram of radium-226 (<i>T</i><sub>½</sub> = ${M.RA.half} years) holds <i>N</i> = ${sci(NRA)} nuclei, with λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>about one curie, which was defined from radium. <b>Carbon dating</b> uses carbon-14 (<i>T</i><sub>½</sub> = ${M.C14.half} years): living things keep a steady share, and after death it decays. A bone with 1/8 of the living activity is three half-lives old, ${M.EX3_T.toLocaleString('en-US')} years.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: 'Half left after each half-life',
  },
  {
    kicker: '6.4', title: 'Alpha, beta and gamma', sub: 'three ways to decay, each with its Q',
    body: `
      <p class="lede">A decay can happen only if the products weigh less than the parent. The mass difference is the energy released, <i>Q</i>.</p>
      <p><b>Alpha decay</b>: a heavy nucleus throws out a <sup>4</sup>He nucleus. For uranium-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Momentum is shared equally, so the light alpha takes most of the energy: ${f(M.KA, 2)} MeV, every time, a sharp line.</p>
      <p><b>Beta decay</b>: a neutron becomes a proton, and an electron and an antineutrino leave. Carbon-14 → nitrogen-14 releases ${f(M.QB * 1000, 0)} keV. With three products the energy can be split any way, so the electrons come out with a spread of energies up to <i>Q</i>. That spread is how Pauli, in 1930, knew an unseen particle, the neutrino, was carrying the rest. (β<sup>+</sup> decay turns a proton into a neutron and emits a positron.)</p>
      <p><b>Gamma decay</b>: a nucleus left in an excited state drops to a lower one and gives off a photon, as an atom does, but with a million times the energy. Cobalt-60 beta decays to nickel-60, which then gives off gammas of ${M.CO60[0]} and ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: 'Alpha, beta and gamma',
  },
  {
    kicker: '6.5', title: 'Fission and fusion', sub: 'climbing the curve from both ends',
    body: `
      <p class="lede">A uranium-235 nucleus that absorbs a slow neutron wobbles, stretches and splits in two, releasing two or three neutrons. One typical split:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>The radioactive fragments release more as they decay, about 200 MeV in all per fission: ${sci(M.FISS_JKG, 1)} J from each kilogram, millions of times what burning gives. The released neutrons can split more nuclei, a <b>chain reaction</b>, controlled in a reactor.</p>
      <p>At the light end, nuclei release energy by fusing. The fusion reactors being built use deuterium and tritium:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>Fusion is hard because the nuclei repel: they must collide fast enough to come within the strong force’s reach, at temperatures of about 100 million kelvin. The Sun manages it at 15 million kelvin, slowly, by tunneling (a quantum effect). Its proton–proton chain turns four protons into helium-4, releasing ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: 'Uranium splits; hydrogen fuses',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, drawn to scale with the others: protons grey, neutrons white.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: 'A 5 fm scale bar. An atom is about 100,000 times bigger.', facts: () => [] },
  curve: { text: 'Binding energy per nucleon from Weizsäcker’s formula, along the valley of stable nuclei.', facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: 'Measured values, from atomic masses.', facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: 'The peak of the curve, near A = 60. Nothing can release energy by turning into something else past here.', facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: 'Fusion climbs the steep left side; fission slides down from the right, toward the middle of the curve.', facts: () => [] },
  sample: { text: '144 radioactive nuclei (blue). Each decays at a random moment; grey dots have decayed.', facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: 'The exponential law: half left after one half-life, a quarter after two, and so on.', facts: s => { const t = M.deT(s.c); return [['N/N₀ expected', (2 ** -t).toFixed(3)]]; } },
  count: { text: 'The real count from the sample. Random, so it wanders around the curve.', facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: 'Alpha decay: a ⁴He nucleus leaves with almost all of Q.', facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ['Kα', `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: 'Beta decay: a neutron becomes a proton; an electron and an antineutrino share the energy.', facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: 'Gamma decay: an excited nucleus gives off a photon and settles to its ground state.', facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: 'The spread of electron energies in carbon-14’s beta decay: continuous, from zero up to Q.', facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: 'Uranium-235 (drawn with fewer nucleons than its 235).', facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: 'Neutrons: one absorbed, two or three released.', facts: () => [] },
  fragments: { text: 'The two fission fragments, pushed apart by their electric repulsion: most of the energy is their kinetic energy.', facts: () => [['Q (prompt)', `${M.QF.toFixed(0)} MeV`], ['total, with decays', '≈ 200 MeV']] },
  fusion: { text: 'Deuterium and tritium fuse to helium-4 and a fast neutron.', facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', '14.1 MeV'], ['⁴He', '3.5 MeV']] },
};
