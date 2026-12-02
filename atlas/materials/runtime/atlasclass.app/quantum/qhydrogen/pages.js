// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'The hydrogen atom', sub: 'one proton, one electron, solved exactly',
    body: `
      <p class="lede">Hydrogen is the one atom quantum mechanics solves exactly. In 1926 Erwin Schrödinger put the proton’s Coulomb pull into his new equation and out came Bohr’s energy levels, without Bohr’s ad hoc orbits, along with the shapes of the states, the <b>orbitals</b>.</p>
      <p>The figure shows three of them as clouds of points: each point a place where the electron could be found, drawn at random from |ψ|<sup>2</sup>. The 1s ground state is a ball, 2p has two lobes, and 3d<sub><i>z</i>²</sub> has two lobes and a ring. Each turns slowly about its axis, which is a reminder that these are three-dimensional.</p>
      <p>Each state is fixed by three whole numbers: <i>n</i> (energy and size), ℓ (angular momentum and shape) and <i>m</i> (orientation). This chapter finds where they come from, and what they explain: the spectrum of hydrogen and the layout of the periodic table.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: 'Three states of one electron',
  },
  {
    kicker: '6.1', title: 'A central potential', sub: 'separating r from the angles',
    body: `
      <p class="lede">The electron feels the proton’s Coulomb attraction, which depends only on the distance <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>For any potential that depends only on <i>r</i>, the Schrödinger equation in spherical coordinates separates. Every stationary state is a radial part times an angular part:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>The angular parts, the <b>spherical harmonics</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, are the same for every central potential (6.2). Only the radial equation knows about <i>V</i>. With <i>u</i> = <i>rR</i> it becomes a one-dimensional problem, like those of chapter 3, in an <b>effective potential</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>The added term is a <b>centrifugal barrier</b>: the more angular momentum, the harder it pushes the electron away from the nucleus. Solving it gives the ground state and the natural length of the atom, the <b>Bohr radius</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>Strictly, the proton moves too. Using the <b>reduced mass</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) in place of <i>m</i><sub>e</sub> lowers every energy by a factor ${M.MU_RED.toFixed(5)}. That correction is in every number in this chapter.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: 'The ground state, 1s',
  },
  {
    kicker: '6.2', title: 'Angular momentum', sub: 'L² and one component, never all three',
    body: `
      <p class="lede">Angular momentum <b>L</b> = <b>r</b> × <b>p</b> becomes three operators that do not commute: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, and the same in cyclic order. So no state has a definite <b>L</b> vector. What can be sharp together is its length and one component, by convention <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>with ℓ = 0, 1, 2, … and <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 values. The figure shows ℓ = 2. The length is √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, but <i>L<sub>z</sub></i> can only be 2ħ, ħ, 0, −ħ or −2ħ. So <b>L</b> lies on one of five cones, at a definite angle to <i>z</i>, with its <i>x</i> and <i>y</i> components left uncertain (drawn as <b>L</b> turning round the cone).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Even <i>m</i> = ℓ leaves <b>L</b> ${M.CONES[0].deg.toFixed(1)}° off the axis: if it lay along <i>z</i>, <i>L<sub>x</sub></i> and <i>L<sub>y</sub></i> would both be known to be zero, which the commutator forbids. The letters s, p, d, f for ℓ = 0, 1, 2, 3 come from 19th-century descriptions of spectral lines: sharp, principal, diffuse, fundamental.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: 'Five cones for ℓ = 2',
  },
  {
    kicker: '6.3', title: 'Energy levels and the spectrum', sub: 'Eₙ = −13.6 eV/n²',
    body: `
      <p class="lede">The radial equation has normalizable solutions only at</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>with ℓ = 0 to <i>n</i> − 1. The energy depends on <i>n</i> only, so level <i>n</i> holds <i>n</i><sup>2</sup> states (2<i>n</i><sup>2</sup> counting spin). With the reduced mass, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, which is hydrogen’s measured ionization energy. In the figure, levels stand in columns by ℓ.</p>
      <p>A jump between levels emits or absorbs one photon carrying the difference, which gives the <b>Rydberg formula</b> (found from the lines in 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Jumps down to <i>n</i> = 1 are the ultraviolet <b>Lyman</b> series, to <i>n</i> = 2 the visible <b>Balmer</b> series (Hα ${nm(M.H_A)} nm, red; Hβ ${nm(M.H_B)} nm), to <i>n</i> = 3 the infrared <b>Paschen</b> series. (Wavelengths here are in vacuum; in air Hα is 656.3 nm.)</p>
      <p>Not every jump happens. A photon carries one unit of angular momentum, so in the usual (electric dipole) transitions ℓ changes by exactly one: <b>Δℓ = ±1</b>. The figure follows one electron: a ${nm(M.ABS_41)} nm ultraviolet photon lifts it from 1s to 4p; it falls to 3d (${nm(M.PA_A)} nm, Paschen α), to 2p (${nm(M.H_A)} nm, Hα) and to 1s (${nm(M.LY_A)} nm, Lyman α). The 2s state has no lower state one ℓ away, so it lives about 0.12 s, some 80 million times longer than 2p (1.6 ns).</p>
      <p>Finer effects split these levels slightly: relativity and spin–orbit coupling (the <b>fine structure</b>, of order α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> of the energy, with α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}), and the proton’s magnetism, whose 5.9 × 10<sup>−6</sup> eV splitting of 1s gives the 21 cm radio line that maps hydrogen across the galaxy.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: 'Up by one photon, down by three',
  },
  {
    kicker: '6.4', title: 'Radial wave functions', sub: 'how far out the electron is',
    body: `
      <p class="lede">The chance of finding the electron between <i>r</i> and <i>r</i> + <i>dr</i>, in any direction, is the radial probability density, which counts the area of each shell:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>For 1s it peaks at <i>r</i> = <i>a</i><sub>0</sub>, Bohr’s radius, but its average is further out, because of the long tail:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>The shaded area is the chance of finding the electron within <i>r</i>. Within one Bohr radius it is 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: the electron is more often outside than in.</p>
      <p>Each <i>R</i><sub><i>n</i>ℓ</sub> has <i>n</i> − ℓ − 1 <b>radial nodes</b>, spheres where the electron is never found: 2s has one, at <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. The states with ℓ = <i>n</i> − 1 have none, and peak at <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> for 2p, 9<i>a</i><sub>0</sub> for 3d): Bohr’s orbit radii, as the most likely distances. Atoms grow as <i>n</i><sup>2</sup>: in <i>n</i> = 100 states, hydrogen is about a micrometer across.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: 'Most likely at a₀, on average 1.5 a₀',
  },
  {
    kicker: '6.5', title: 'Orbitals and quantum numbers', sub: 'n, ℓ, m: the shapes of chemistry',
    body: `
      <p class="lede">An orbital is |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> drawn in space. Its shape comes from <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, its size from <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>s states are spherical. 2p<sub><i>z</i></sub> vanishes on the plane θ = 90°: two lobes along <i>z</i>. 3d<sub><i>z</i>²</sub> vanishes on two cones at θ = 54.7° and 125.3°, where 3 cos<sup>2</sup>θ = 1: two lobes and a ring. Each orbital has ℓ angular nodes (planes or cones) and <i>n</i> − ℓ − 1 radial ones, <i>n</i> − 1 in all.</p>
      <p>The figure’s clouds are ${M.CLOUD_N} points each, drawn at random from these densities, at different scales (see the bars). The <i>m</i> = ±1 states are rings around <i>z</i>; chemists add them in pairs to get the real p<sub><i>x</i></sub> and p<sub><i>y</i></sub> orbitals, copies of p<sub><i>z</i></sub> along the other axes.</p>
      <p>In atoms with more electrons the same labels survive, though the energies now depend on ℓ too. Add the electron’s spin (<i>m<sub>s</sub></i> = ±½, chapter 7) and the rule that no two electrons share all four numbers, and the shells hold 2, 8, 18, 32: the rows of the periodic table.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: 'Two lobes and a ring: 3d',
  },
];

export const PLATES = {
  nuclei: { text: 'The proton, the z axis and a scale bar for each cloud. The proton is far too small to see at this scale.', facts: () => [['proton radius', '0.84 fm'], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: 'The 1s ground state: a spherical cloud, densest at the proton.', facts: () => [['n, ℓ, m', '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', '1.5 a₀']] },
  p2: { text: 'The 2p state with m = 0 (2p_z): two lobes along z, nothing on the plane between.', facts: () => [['n, ℓ, m', '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', '5 a₀']] },
  d3: { text: 'The 3d state with m = 0 (3d_z²): two lobes along z and a ring around the middle, split by two cones of zero.', facts: () => [['n, ℓ, m', '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', '10.5 a₀']] },
  zaxis: { text: 'The z axis: the direction along which the component of L is sharp.', facts: () => [] },
  cones: { text: 'For ℓ = 2, L can only lie on one of five cones, one for each m. Every cone has the same slant length, √6 ħ.', facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: 'The angular momentum vector: its length and its z-component are sharp, its x and y components are not, drawn as a turn around the cone.', facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ['angle to z', `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: 'The z-component Lz = mħ, a whole number of ħ.', facts: s => [['Lz', `${M.angM(s.c)} ħ`]] },
  levels6: { text: 'The energy levels, in columns by ℓ (s, p, d, f). In hydrogen the energy depends on n alone.', facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: 'E = 0: above it the electron is no longer bound.', facts: () => [['ionization energy', `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: 'The electron, jumping 1s → 4p → 3d → 2p → 1s: ℓ changes by one at every step.', facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: 'The photons: blue taken in, red given out. Each carries exactly the energy between the two levels, so its wavelength is λ = hc/ΔE.', facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: 'P(r) for 1s: a single peak at a₀.', facts: () => [['peak', '1 a₀'], ['⟨r⟩', '1.5 a₀']] },
  r2s: { text: 'P(r) for 2s: a small inner hump, a node at 2a₀, then the main peak.', facts: () => [['node', '2 a₀'], ['⟨r⟩', '6 a₀']] },
  r2p: { text: 'P(r) for 2p: one peak at 4a₀, no node.', facts: () => [['peak', '4 a₀'], ['⟨r⟩', '5 a₀']] },
  r3d: { text: 'P(r) for 3d: one peak at 9a₀, no node.', facts: () => [['peak', '9 a₀'], ['⟨r⟩', '10.5 a₀']] },
  inside: { text: 'The shaded area: the chance of finding a 1s electron closer than r.', facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: 'The most likely distance (dashed, a₀) and the average (solid, 1.5a₀) for 1s.', facts: () => [['most likely', '1 a₀'], ['average', '1.5 a₀']] },
};
