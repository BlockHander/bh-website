// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Scattering and tunneling', sub: 'free packets, steps and barriers',
    body: `
      <p class="lede">Roll a ball at a hill too high for it and it rolls back, every time. Send an electron at an energy barrier too high for it and, some of the time, it is found on the far side. Nothing pushed it over; its wave never stopped at the wall.</p>
      <p>The figure shows that wave: arriving from the left, mostly reflected, dying away exponentially inside the barrier, and leaving on the right smaller but whole. The chance of getting through is the ratio of the squared amplitudes, the <b>transmission coefficient</b> <i>T</i>.</p>
      <p>This chapter treats unbound particles: how a packet moves and spreads, what a step in the potential does, how a barrier is tunneled, and two things tunneling explains: the microscope that sees single atoms, and the decay of heavy nuclei.</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: 'A wave through a wall',
  },
  {
    kicker: '4.1', title: 'The free particle', sub: 'packets, group velocity and spreading',
    body: `
      <p class="lede">With <i>V</i> = 0 the stationary states are plane waves <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, ω = ħ<i>k</i><sup>2</sup>/2<i>m</i>. None is normalizable, so none is a real particle. A particle is a <b>packet</b>, a superposition over a range of <i>k</i>:</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>The packet as a whole moves at the <b>group velocity</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>, the classical speed. Its crests ride at the phase velocity ω/<i>k</i>, half that, so they drift backward through it (the blue dot against the red).</p>
      <p>Because each <i>k</i> moves at its own speed, the packet spreads. A Gaussian of initial width σ widens as</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>doubling its width in time 2<i>m</i>σ<sup>2</sup>√3/ħ. The narrower it starts, the wider its spread of momenta and the faster it spreads: the uncertainty principle in motion.</p>
      <p><b>Example.</b> An electron located to σ = ${M.EL.s} nm: 2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s, a fraction of a femtosecond. A ${M.BALL.m * 1000} g bead located to 1 μm: ${sci(M.BALL_TSTAR)} s, about ${sci(M.BALL_TSTAR / M.YEAR, 0)} years, so everyday objects stay put.</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: 'A packet moves and spreads',
  },
  {
    kicker: '4.2', title: 'A potential step', sub: 'reflection where a ball would pass',
    body: `
      <p class="lede">A particle meets a step: <i>V</i> = 0 for <i>x</i> &lt; 0, <i>V</i> = <i>V</i><sub>0</sub> for <i>x</i> &gt; 0. Write the stationary state as an incident wave, a reflected wave and a transmitted one, and match ψ and ψ′ at the step.</p>
      <p><b>Above the step</b> (<i>E</i> &gt; <i>V</i><sub>0</sub>), the wavenumber drops from <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ to <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ, and part of the wave reflects:</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>A classical particle with more than enough energy would always pass. With <i>E</i> = 2<i>V</i><sub>0</sub>, <i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 and <i>R</i> = ${M.STEP_R.toFixed(4)}: about 3% bounce back. Where the reflected wave overlaps the incident one, |ψ|<sup>2</sup> ripples.</p>
      <p><b>Below the step</b> (<i>E</i> &lt; <i>V</i><sub>0</sub>), everything is reflected, <i>R</i> = 1, but the wave still enters the step as <i>e</i><sup>−κ<i>x</i></sup> with κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ. For an electron 1 eV below the top, the penetration depth is 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm. In front of the step, incident and reflected waves make a standing wave.</p>
      <p><i>T</i> is not |<i>t</i>|<sup>2</sup> here: it is the ratio of probability currents, which carries the speeds, so <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup>. When the far side is at the same potential, as for a barrier, the speeds match and <i>T</i> = |<i>t</i>|<sup>2</sup>.</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: 'Above the step, and below it',
  },
  {
    kicker: '4.3', title: 'Tunneling', sub: 'through a barrier too high to climb',
    body: `
      <p class="lede">Now a barrier of height <i>V</i><sub>0</sub> and width <i>a</i>, with <i>E</i> &lt; <i>V</i><sub>0</sub>. Inside it ψ is a mix of <i>e</i><sup>κ<i>x</i></sup> and <i>e</i><sup>−κ<i>x</i></sup>, and what reaches the far wall sets off a transmitted wave. Matching at both walls gives exactly</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>the approximation holding once κ<i>a</i> ≫ 1. The exponential is everything: <i>T</i> falls by <i>e</i><sup>−2</sup> each time the barrier thickens by one penetration depth (the curve below the figure).</p>
      <p><b>Example.</b> An electron with ${M.EB.E} eV meets a ${M.EB.V0} eV barrier: κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup>.</p>
      <table class="data">
        <tr><th>width</th><th><i>T</i> exact</th><th>approximation</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>Doubling the width cuts <i>T</i> by a factor of about ${f(M.EB_T05 / M.EB_T10, 0)}. A proton in the same place has κ larger by √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43, and <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> for 0.5 nm: tunneling is for light particles and thin barriers.</p>
      <p>Energy is conserved throughout: the transmitted wave has the same energy as the incident one, only less of it arrives. Tunneling is simply what waves do at a barrier.</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: 'Thicker barrier, exponentially less through',
  },
  {
    kicker: '4.4', title: 'The scanning tunneling microscope', sub: 'seeing atoms with a tunneling current',
    body: `
      <p class="lede">In 1981 Gerd Binnig and Heinrich Rohrer, at IBM in Zürich, held a sharp metal tip a few tenths of a nanometer above a conducting surface and applied a small voltage. Electrons tunnel across the vacuum gap, a barrier about one work function high, and the current varies as <i>e</i><sup>−2κ<i>d</i></sup> with the gap <i>d</i>.</p>
      <p>With a work function of φ ≈ ${M.STM.phi} eV, κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup>, so</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>Bring the tip 0.1 nm closer, about a third of an atom’s width, and the current rises almost ninefold. That sensitivity is the whole trick. A feedback loop moves the tip up and down to hold the current constant as it scans, and the tip’s height, recorded line by line, is a map of the surface atom by atom (the red trace).</p>
      <p>Because almost all the current flows through the single atom at the very end of the tip, the resolution is far finer than the tip itself. Binnig and Rohrer shared the 1986 Nobel Prize in Physics for it. The tip can also push single atoms around: in 1989 an IBM team spelled out “IBM” in 35 xenon atoms.</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: 'A tip that feels atoms',
  },
  {
    kicker: '4.5', title: 'Alpha decay', sub: 'Gamow’s explanation',
    body: `
      <p class="lede">An alpha particle (two protons and two neutrons) inside a heavy nucleus is held by the strong force, a well a few femtometers wide. Outside, the remaining nucleus repels it with the Coulomb force, which makes a barrier many MeV higher than the alpha’s energy.</p>
      <p>Classically the alpha could never leave. In 1928 George Gamow, and independently Ronald Gurney and Edward Condon, treated it as a wave bouncing inside the nucleus, with a tiny chance of tunneling out on each bounce. The chance is <i>e</i><sup>−2γ</sup> with γ = ∫κ <i>dr</i> across the barrier, and κ depends on how far the energy is below the barrier’s top.</p>
      <p>A small change in energy changes the barrier’s thickness, and the exponential turns that into an enormous change in lifetime:</p>
      <table class="data">
        <tr><th>nucleus</th><th>alpha energy</th><th>half-life</th></tr>
        <tr><td>polonium-212</td><td>${M.PO.E} MeV</td><td>about ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>uranium-238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} years</td></tr>
      </table>
      <p>Twice the energy, and a half-life about ${sci(M.ALPHA_RATIO, 0)} times shorter. The Geiger–Nuttall rule, found from data in 1911 (log half-life falling steeply as alpha energy rises), had waited 17 years for this explanation.</p>
      <p>The same tunneling, run backward, is how the Sun shines: protons in its core lack the energy to climb over each other’s Coulomb barrier, and fuse only by tunneling through it.</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: 'An alpha leaks through the Coulomb barrier',
  },
];

export const PLATES = {
  dens: { text: 'The probability density of a free packet: it travels at the classical speed and spreads as it goes.', facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: 'The real part of ψ: the crests inside the packet. They are shorter at the front, where the faster components have gathered.', facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: 'Red: the packet’s center, moving at the group velocity ħk/m. Blue: one crest, moving at the phase velocity ħk/2m, so it slides back through the packet.', facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: 'The packet’s width, growing as σ√(1 + (ħt/2mσ²)²).', facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ['σ at t = 0', `${M.FREE.s}`]] },
  above: { text: 'A wave with twice the step’s height in energy. Most goes on, more slowly (a longer wavelength); about 3% reflects, and the overlap makes |ψ|² ripple.', facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: 'A wave with half the step’s height in energy. All of it reflects, making a standing wave, but ψ reaches into the step as a decaying tail.', facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: 'A rectangular barrier twice as high as the particle’s energy, its width sweeping.', facts: s => [['width a', M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: 'The stationary scattering state, its real part turning in time: incident plus reflected on the left, a decaying mix inside, a smaller transmitted wave on the right.', facts: s => { const S = M.barrier(M.barA(s.c)); return [['T = |t|²', S.T.toFixed(3)], ['R', S.R.toFixed(3)], ['R + T', (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: '|ψ|²: rippled on the left where incident and reflected waves interfere, falling through the barrier, flat on the right where only one wave travels.', facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: 'The exact transmission against the barrier’s width, for E = V₀/2. Each added unit of width cuts it by about e^(−2κ).', facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: 'A conducting surface: a row of atoms, each a bump in the electrons’ density.', facts: () => [['work function', `≈ ${M.STM.phi} eV`]] },
  tip: { text: 'A sharp metal tip, ending in a single atom, held a few tenths of a nanometer above the surface.', facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: 'Electrons tunneling across the vacuum gap. The current falls by e^(−2κd): almost ninefold for every 0.1 nm.', facts: () => [['per 0.1 nm', `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: 'The tip’s height as the feedback keeps the current constant: a profile of the atoms.', facts: s => [['tip at', M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: 'The alpha’s potential energy: a deep well inside the nucleus (the strong force) and, outside, a Coulomb barrier falling as 1/r.', facts: () => [['outside', 'V ∝ 1/r']] },
  aenergy: { text: 'The alpha’s energy: below the barrier’s top, so classically trapped.', facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: 'The alpha’s wave, drawn schematically: oscillating inside, decaying through the barrier, leaving as a small outgoing wave.', facts: () => [['escape per bounce', 'e^(−2∫κ dr)']] },
};
